import { useEffect, useMemo, useRef, useState } from 'react'
import QuestionModals from './components/QuestionModals'
import QuestionSummaryCards from './components/QuestionSummaryCards'
import QuestionToast from './components/QuestionToast'
import QuestionsTable from './components/QuestionsTable'
import { initialQuestions } from './data/questionsData'
import {
  filterQuestions,
  formatQuestionId,
  formatToday,
  PAGE_SIZE,
} from './utils/questionHelpers'

const emptyForm = {
  en: '',
  category: 'Password Management',
  scoringType: 'Direct Scoring',
}

function Questions() {
  const [questions, setQuestions] = useState(initialQuestions)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('ALL')
  const [currentPage, setCurrentPage] = useState(1)
  const [nextQuestionNumber, setNextQuestionNumber] = useState(19)
  const [activeQuestionId, setActiveQuestionId] = useState(null)
  const [modalType, setModalType] = useState(null)
  const [addForm, setAddForm] = useState(emptyForm)
  const [editForm, setEditForm] = useState(emptyForm)
  const [toastMessage, setToastMessage] = useState('')
  const [toastVisible, setToastVisible] = useState(false)
  const toastTimerRef = useRef(null)

  const filteredQuestions = useMemo(
    () => filterQuestions(questions, query, category),
    [questions, query, category],
  )
  const activeQuestion = questions.find(
    (question) => question.id === activeQuestionId,
  )
  const nextQuestionId = formatQuestionId(nextQuestionNumber)

  useEffect(() => {
    if (!modalType) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') setModalType(null)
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

  const openEditModal = (question) => {
    setActiveQuestionId(question.id)
    setEditForm({
      en: question.en,
      category: question.category,
      scoringType: question.scoringType,
    })
    setModalType('edit')
  }

  const handleAddSubmit = (event) => {
    event.preventDefault()
    const text = addForm.en.trim()
    if (!text) return

    const item = {
      id: nextQuestionId,
      en: text,
      category: addForm.category,
      scoringType: addForm.scoringType,
      lastUpdated: formatToday(),
    }
    const updatedQuestions = [...questions, item]
    const updatedFiltered = filterQuestions(updatedQuestions, query, category)

    setQuestions(updatedQuestions)
    setNextQuestionNumber((number) => number + 1)
    setCurrentPage(
      Math.max(1, Math.ceil(updatedFiltered.length / PAGE_SIZE)),
    )
    setModalType(null)
    showToast(
      `Question ${item.id} added successfully. Change logged in audit trail.`,
    )
  }

  const handleEditSubmit = (event) => {
    event.preventDefault()
    setModalType('confirm')
  }

  const finalizeUpdate = () => {
    if (!activeQuestion) {
      setModalType(null)
      return
    }
    const updatedQuestion = {
      ...activeQuestion,
      en: editForm.en.trim(),
      category: editForm.category,
      scoringType: editForm.scoringType,
      lastUpdated: formatToday(),
    }
    setQuestions((currentQuestions) =>
      currentQuestions.map((question) =>
        question.id === updatedQuestion.id ? updatedQuestion : question,
      ),
    )
    setModalType(null)
    showToast(
      `Question ${updatedQuestion.id} updated successfully. Change logged in audit trail.`,
    )
  }

  const deleteQuestion = (questionId) => {
    const updatedQuestions = questions.filter(
      (question) => question.id !== questionId,
    )
    const updatedFiltered = filterQuestions(updatedQuestions, query, category)
    const maxPage = Math.max(
      1,
      Math.ceil(updatedFiltered.length / PAGE_SIZE),
    )

    setQuestions(updatedQuestions)
    setCurrentPage((page) => Math.min(page, maxPage))
    showToast(
      `Question ${questionId} deleted. Change logged in audit trail.`,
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
          Questions Management
        </h1>
        <p className="text-sm text-[#43474e]">
          Manage assessment questions across CyberSense security behavior
          categories.
        </p>
      </section>

      <QuestionSummaryCards totalQuestions={questions.length} />

      <QuestionsTable
        filteredQuestions={filteredQuestions}
        query={query}
        category={category}
        currentPage={currentPage}
        onQueryChange={handleQueryChange}
        onCategoryChange={handleCategoryChange}
        onPageChange={setCurrentPage}
        onAdd={openAddModal}
        onEdit={openEditModal}
        onDelete={deleteQuestion}
      />

      <section className="flex items-start gap-3.5 rounded-xl border border-blue-100/90 bg-blue-50/70 p-4">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#0d1f38] text-blue-300">
          <span className="material-symbols-outlined text-[19px]">
            verified_user
          </span>
        </div>
        <div>
          <h3 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
            Assessment Integrity
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            CyberSense uses a fixed assessment structure consisting of 18
            questions across six security behavior categories. Administrators
            may refine question wording without changing the assessment
            structure or scoring methodology.
          </p>
        </div>
      </section>

      <QuestionModals
        modalType={modalType}
        questionId={
          modalType === 'edit' || modalType === 'confirm'
            ? activeQuestionId
            : nextQuestionId
        }
        addForm={addForm}
        editForm={editForm}
        onAddFormChange={setAddForm}
        onEditFormChange={setEditForm}
        onClose={() => setModalType(null)}
        onAddSubmit={handleAddSubmit}
        onEditSubmit={handleEditSubmit}
        onConfirmUpdate={finalizeUpdate}
      />
      <QuestionToast visible={toastVisible} message={toastMessage} />
    </div>
  )
}

export default Questions
