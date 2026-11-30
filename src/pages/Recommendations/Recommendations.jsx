import { useEffect, useMemo, useRef, useState } from 'react'
import RecommendationModals from './components/RecommendationModals'
import RecommendationsTable from './components/RecommendationsTable'
import RecommendationSummaryCards from './components/RecommendationSummaryCards'
import RecommendationToast from './components/RecommendationToast'
import { initialRecommendations } from './data/recommendationsData'
import { initialQuestions } from '../Questions/data/questionsData'
import {
  filterRecommendations,
  formatRecommendationId,
  formatToday,
  PAGE_SIZE,
} from './utils/recommendationHelpers'

const emptyForm = {
  questionId: '',
  title: '',
  content: '',
}

function Recommendations() {
  const [recommendations, setRecommendations] = useState(initialRecommendations)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('ALL')
  const [currentPage, setCurrentPage] = useState(1)
  const [nextRecommendationNumber, setNextRecommendationNumber] = useState(19)
  const [activeRecommendationId, setActiveRecommendationId] = useState(null)
  const [pendingDeleteRecommendationId, setPendingDeleteRecommendationId] =
    useState(null)
  const [modalType, setModalType] = useState(null)
  const [addForm, setAddForm] = useState(emptyForm)
  const [editForm, setEditForm] = useState(emptyForm)
  const [toastMessage, setToastMessage] = useState('')
  const [toastVisible, setToastVisible] = useState(false)
  const toastTimerRef = useRef(null)

  const questionsById = useMemo(
    () => Object.fromEntries(initialQuestions.map((question) => [question.id, question])),
    [],
  )
  const filteredRecommendations = useMemo(
    () => filterRecommendations(recommendations, query, category),
    [recommendations, query, category],
  )
  const activeRecommendation =
    recommendations.find(
      (recommendation) => recommendation.id === activeRecommendationId,
    ) ?? null
  const pendingDeleteRecommendation =
    recommendations.find(
      (recommendation) =>
        recommendation.id === pendingDeleteRecommendationId,
    ) ?? null
  const nextRecommendationId = formatRecommendationId(nextRecommendationNumber)

  useEffect(() => {
    if (!modalType) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        if (modalType === 'delete') setPendingDeleteRecommendationId(null)
        setModalType(null)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [modalType])

  useEffect(
    () => () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    },
    [],
  )

  const showToast = (message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToastMessage(message)
    setToastVisible(true)
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false)
      toastTimerRef.current = null
    }, 3500)
  }

  const openAddModal = () => {
    setAddForm({ ...emptyForm })
    setModalType('add')
  }

  const openViewModal = (recommendation) => {
    setActiveRecommendationId(recommendation.id)
    setModalType('view')
  }

  const openEditModal = (recommendation) => {
    setActiveRecommendationId(recommendation.id)
    setEditForm({
      questionId: recommendation.questionId,
      title: recommendation.title,
      content: recommendation.content,
    })
    setModalType('edit')
  }

  const openEditFromView = () => {
    if (!activeRecommendation) return
    setEditForm({
      questionId: activeRecommendation.questionId,
      title: activeRecommendation.title,
      content: activeRecommendation.content,
    })
    setModalType('edit')
  }

  const handleAddSubmit = (event) => {
    event.preventDefault()
    const question = questionsById[addForm.questionId]
    if (!question) return

    const item = {
      id: nextRecommendationId,
      questionId: question.id,
      title: addForm.title.trim(),
      category: question.category,
      content: addForm.content.trim(),
      lastUpdated: formatToday(),
    }
    if (!item.title || !item.content) return

    const updatedRecommendations = [...recommendations, item]
    const updatedFiltered = filterRecommendations(
      updatedRecommendations,
      query,
      category,
    )
    setRecommendations(updatedRecommendations)
    setNextRecommendationNumber((number) => number + 1)
    setCurrentPage(
      Math.max(1, Math.ceil(updatedFiltered.length / PAGE_SIZE)),
    )
    setModalType(null)
    showToast(
      `Recommendation ${item.id} added and linked to ${item.questionId}. Change logged in audit trail.`,
    )
  }

  const handleEditSubmit = (event) => {
    event.preventDefault()
    setModalType('confirm')
  }

  const finalizeUpdate = () => {
    const question = questionsById[editForm.questionId]
    if (!activeRecommendation || !question) {
      setModalType(null)
      return
    }

    const updatedRecommendation = {
      ...activeRecommendation,
      questionId: question.id,
      category: question.category,
      title: editForm.title.trim(),
      content: editForm.content.trim(),
      lastUpdated: formatToday(),
    }
    const updatedRecommendations = recommendations.map((recommendation) =>
      recommendation.id === updatedRecommendation.id
        ? updatedRecommendation
        : recommendation,
    )
    const updatedFiltered = filterRecommendations(
      updatedRecommendations,
      query,
      category,
    )
    const maxPage = Math.max(
      1,
      Math.ceil(updatedFiltered.length / PAGE_SIZE),
    )

    setRecommendations(updatedRecommendations)
    setCurrentPage((page) => Math.min(page, maxPage))
    setModalType(null)
    showToast(
      `Recommendation ${updatedRecommendation.id} updated successfully. Change logged in audit trail.`,
    )
  }

  const openDeleteModal = (recommendation) => {
    setPendingDeleteRecommendationId(recommendation.id)
    setModalType('delete')
  }

  const cancelDelete = () => {
    setPendingDeleteRecommendationId(null)
    setModalType(null)
  }

  const confirmDelete = () => {
    const recommendationId = pendingDeleteRecommendationId
    if (!recommendationId) {
      setModalType(null)
      return
    }

    const updatedRecommendations = recommendations.filter(
      (recommendation) => recommendation.id !== recommendationId,
    )
    const updatedFiltered = filterRecommendations(
      updatedRecommendations,
      query,
      category,
    )
    const maxPage = Math.max(
      1,
      Math.ceil(updatedFiltered.length / PAGE_SIZE),
    )

    setRecommendations(updatedRecommendations)
    setCurrentPage((page) => Math.min(page, maxPage))
    setPendingDeleteRecommendationId(null)
    setModalType(null)
    showToast(
      `Recommendation ${recommendationId} deleted. Change logged in audit trail.`,
    )
  }

  const handleQueryChange = (nextQuery) => {
    setQuery(nextQuery)
    setCurrentPage(1)
  }

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory)
    setCurrentPage(1)
  }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 bg-white px-6 py-10">
      <section className="flex flex-col gap-1">
        <h1 className="text-[28px] leading-9 font-semibold tracking-tight text-[#121c2a]">
          Recommendations Management
        </h1>
        <p className="text-sm text-[#43474e]">
          Manage specific cybersecurity recommendations, each linked to an
          assessment question.
        </p>
      </section>

      <div className="flex items-center gap-6 border-b border-slate-200">
        <button
          type="button"
          className="flex items-center gap-2 border-b-2 border-blue-600 px-1 pb-3 text-sm font-semibold text-blue-900 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">verified</span>
          <span>Security Recommendations</span>
        </button>
      </div>

      <RecommendationSummaryCards
        totalRecommendations={recommendations.length}
      />

      <div className="w-full space-y-6">
        <RecommendationsTable
          filteredRecommendations={filteredRecommendations}
          query={query}
          category={category}
          currentPage={currentPage}
          onQueryChange={handleQueryChange}
          onCategoryChange={handleCategoryChange}
          onPageChange={setCurrentPage}
          onAdd={openAddModal}
          onView={openViewModal}
          onEdit={openEditModal}
          onDelete={openDeleteModal}
          questionsById={questionsById}
        />
      </div>

      <section className="flex items-start gap-3.5 rounded-xl border border-blue-100/90 bg-blue-50/70 p-4">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#0d1f38] text-blue-300">
          <span className="material-symbols-outlined text-[19px]">verified</span>
        </div>
        <div>
          <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
            Recommendation Guidelines
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Each specific recommendation is linked to one assessment question
            across six behavior categories. Administrators may update
            recommendation content without modifying assessment scores or
            scoring rules.
          </p>
        </div>
      </section>

      <RecommendationModals
        modalType={modalType}
        recommendation={activeRecommendation}
        pendingDeleteRecommendation={pendingDeleteRecommendation}
        recommendationId={nextRecommendationId}
        addForm={addForm}
        editForm={editForm}
        onAddFormChange={setAddForm}
        onEditFormChange={setEditForm}
        questions={initialQuestions}
        questionsById={questionsById}
        recommendations={recommendations}
        onClose={() => setModalType(null)}
        onAddSubmit={handleAddSubmit}
        onViewEdit={openEditFromView}
        onEditSubmit={handleEditSubmit}
        onConfirmUpdate={finalizeUpdate}
        onCancelUpdate={() => setModalType(null)}
        onConfirmDelete={confirmDelete}
        onCancelDelete={cancelDelete}
      />
      <RecommendationToast visible={toastVisible} message={toastMessage} />
    </div>
  )
}

export default Recommendations
