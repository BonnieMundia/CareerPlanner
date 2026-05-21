import { storage } from './storage.js'
import { PIPELINE_COLUMNS } from '../utils/constants.js'
import { timeAgo, generateId, escapeHtml } from '../utils/helpers.js'
import { showToast } from './alerts.js'

const ICONS = {
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3,6 5,6 21,6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>`,
  note:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  link:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  plus:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
}

export function renderPipelinePage() {
  const pipeline = storage.get('pipeline', {})
  const allJobs = storage.get('jobs_ranked', [])

  const colCounts = PIPELINE_COLUMNS.reduce((acc, col) => {
    acc[col.id] = (pipeline[col.id] || []).length
    return acc
  }, {})

  const totalApps = Object.values(colCounts).reduce((a, b) => a + b, 0)
  const interviews = (colCounts.interview || 0) + (colCounts.phone_screen || 0)
  const offers = colCounts.offer || 0

  return `
    <div class="pipeline-stats">
      <div class="pipeline-stat">
        <div class="pipeline-stat-value">${totalApps}</div>
        <div class="pipeline-stat-label">Total Applications</div>
      </div>
      <div class="pipeline-stat">
        <div class="pipeline-stat-value">${colCounts.applied || 0}</div>
        <div class="pipeline-stat-label">Applied</div>
      </div>
      <div class="pipeline-stat">
        <div class="pipeline-stat-value" style="color:var(--indigo)">${interviews}</div>
        <div class="pipeline-stat-label">Interviews</div>
      </div>
      <div class="pipeline-stat">
        <div class="pipeline-stat-value" style="color:var(--green)">${offers}</div>
        <div class="pipeline-stat-label">Offers</div>
      </div>
    </div>
    <div class="pipeline-board" id="pipeline-board">
      ${PIPELINE_COLUMNS.map(col => renderColumn(col, pipeline[col.id] || [])).join('')}
    </div>`
}

function renderColumn(col, cards) {
  return `
    <div class="pipeline-column" data-column="${col.id}">
      <div class="column-header">
        <div class="column-dot" style="background:${col.color}"></div>
        <span class="column-title">${col.label}</span>
        <span class="column-count">${cards.length}</span>
      </div>
      <div class="column-cards" data-column="${col.id}"
           ondragover="event.preventDefault();this.classList.add('drag-over')"
           ondragleave="this.classList.remove('drag-over')"
           ondrop="window._pipeline.onDrop(event,'${col.id}')">
        ${cards.map(card => renderPipelineCard(card, col)).join('')}
        <div class="add-card-zone" onclick="window._pipeline.promptAddCard('${col.id}')">
          ${ICONS.plus} Add card
        </div>
      </div>
    </div>`
}

function renderPipelineCard(card, col) {
  return `
    <div class="pipeline-card" draggable="true" id="pcard-${card.jobId || card.id}"
         data-job-id="${card.jobId || card.id}" data-column="${col.id}"
         ondragstart="window._pipeline.onDragStart(event)">
      <div class="pipeline-card-title">${escapeHtml(card.title)}</div>
      <div class="pipeline-card-company">${escapeHtml(card.company)}</div>
      ${card.notes ? `<div class="pipeline-card-note">${escapeHtml(card.notes)}</div>` : ''}
      <div class="pipeline-card-footer">
        <span class="pipeline-card-date">${timeAgo(card.addedAt)}</span>
        <div class="pipeline-card-actions">
          <button class="pipeline-icon-btn" title="Add note"
            onclick="window._pipeline.editNote('${card.jobId || card.id}','${col.id}')">${ICONS.note}</button>
          ${card.url ? `<a class="pipeline-icon-btn" href="${escapeHtml(card.url)}" target="_blank" rel="noopener" title="View job">${ICONS.link}</a>` : ''}
          <button class="pipeline-icon-btn" title="Remove"
            onclick="window._pipeline.removeCard('${card.jobId || card.id}','${col.id}')"
            style="color:var(--red)">${ICONS.trash}</button>
        </div>
      </div>
    </div>`
}

export function initPipelineHandlers() {
  let draggingId = null
  let draggingFrom = null

  window._pipeline = {
    onDragStart(e) {
      const card = e.currentTarget
      draggingId = card.dataset.jobId
      draggingFrom = card.dataset.column
      card.classList.add('dragging')
      e.dataTransfer.effectAllowed = 'move'
    },
    onDrop(e, toColumn) {
      e.preventDefault()
      e.currentTarget.classList.remove('drag-over')
      document.querySelectorAll('.pipeline-card.dragging').forEach(c => c.classList.remove('dragging'))
      if (!draggingId) return
      moveCard(draggingId, draggingFrom, toColumn)
      draggingId = null
      draggingFrom = null
      refreshPipeline()
    },
    removeCard(jobId, column) {
      const pipeline = storage.get('pipeline', {})
      if (pipeline[column]) {
        pipeline[column] = pipeline[column].filter(c => (c.jobId || c.id) !== jobId)
        storage.set('pipeline', pipeline)
      }
      const saved = storage.get('saved_jobs', [])
      storage.set('saved_jobs', saved.filter(id => id !== jobId))
      refreshPipeline()
      showToast('Card removed', '', 'info', 2000)
    },
    editNote(jobId, column) {
      const note = prompt('Add a note for this application:')
      if (note === null) return
      const pipeline = storage.get('pipeline', {})
      const col = pipeline[column] || []
      const card = col.find(c => (c.jobId || c.id) === jobId)
      if (card) {
        card.notes = note
        storage.set('pipeline', pipeline)
        refreshPipeline()
      }
    },
    promptAddCard(column) {
      const title = prompt('Job title:')
      if (!title) return
      const company = prompt('Company name:') || ''
      const pipeline = storage.get('pipeline', {})
      if (!pipeline[column]) pipeline[column] = []
      pipeline[column].push({
        id: generateId(),
        jobId: generateId(),
        title,
        company,
        url: '',
        addedAt: new Date().toISOString(),
        notes: ''
      })
      storage.set('pipeline', pipeline)
      refreshPipeline()
    }
  }
}

function moveCard(jobId, fromColumn, toColumn) {
  if (fromColumn === toColumn) return
  const pipeline = storage.get('pipeline', {})
  const fromList = pipeline[fromColumn] || []
  const cardIdx = fromList.findIndex(c => (c.jobId || c.id) === jobId)
  if (cardIdx === -1) return
  const [card] = fromList.splice(cardIdx, 1)
  pipeline[fromColumn] = fromList
  if (!pipeline[toColumn]) pipeline[toColumn] = []
  pipeline[toColumn].push(card)
  storage.set('pipeline', pipeline)
  showToast(`Moved to ${toColumn.replace('_', ' ')}`, card.title, 'success', 2000)
}

function refreshPipeline() {
  const page = document.getElementById('page-pipeline')
  if (!page || !page.classList.contains('active')) return
  const content = page.querySelector('.pipeline-content')
  if (content) content.innerHTML = renderPipelinePage()
  initPipelineHandlers()
}
