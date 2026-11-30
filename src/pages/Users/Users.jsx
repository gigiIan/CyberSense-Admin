import { useEffect, useState } from 'react'
import UserModals from './components/UserModals'
import UserSummaryCards from './components/UserSummaryCards'
import UsersTable from './components/UsersTable'
import { initialUsers } from './data/usersData'

function Users() {
  const [users, setUsers] = useState(initialUsers)
  const [activeCount, setActiveCount] = useState(2710)
  const [inactiveCount, setInactiveCount] = useState(135)
  const [modalType, setModalType] = useState(null)
  const [selectedUserId, setSelectedUserId] = useState(null)
  const [selectedAttempt, setSelectedAttempt] = useState(null)
  const [selectedAttemptNumber, setSelectedAttemptNumber] = useState(1)
  const selectedUser = users.find((user) => user.id === selectedUserId) ?? null

  useEffect(() => {
    if (!modalType) return undefined

    document.body.classList.add('overflow-hidden')
    const handleEscape = (event) => {
      if (event.key === 'Escape') setModalType(null)
    }

    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.classList.remove('overflow-hidden')
      window.removeEventListener('keydown', handleEscape)
    }
  }, [modalType])

  const showUserModal = (type, user) => {
    setSelectedUserId(user.id)
    setSelectedAttempt(null)
    setModalType(type)
  }

  const openAttemptDetail = (attempt, attemptNumber) => {
    setSelectedAttempt(attempt)
    setSelectedAttemptNumber(attemptNumber)
    setModalType('detail')
  }

  const returnToHistory = () => {
    setModalType('history')
  }

  const confirmStatusChange = () => {
    if (!selectedUser) return

    const nextStatus =
      selectedUser.status === 'Active' ? 'Inactive' : 'Active'
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === selectedUser.id ? { ...user, status: nextStatus } : user,
      ),
    )

    if (nextStatus === 'Inactive') {
      setActiveCount((count) => count - 1)
      setInactiveCount((count) => count + 1)
    } else {
      setActiveCount((count) => count + 1)
      setInactiveCount((count) => count - 1)
    }
    setModalType(null)
  }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 bg-white px-6 py-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.01em] text-[#121c2a]">
          Users Management
        </h1>
        <p className="text-sm leading-[22px] text-[#43474e]">
          Manage registered CyberSense user accounts and monitor account
          status.
        </p>
      </header>

      <UserSummaryCards
        activeCount={activeCount}
        inactiveCount={inactiveCount}
      />

      <UsersTable
        users={users}
        onDetails={(user) => showUserModal('details', user)}
        onHistory={(user) => showUserModal('history', user)}
        onStatusChange={(user) => showUserModal('confirm', user)}
      />

      <UserModals
        modalType={modalType}
        user={selectedUser}
        attempt={selectedAttempt}
        attemptNumber={selectedAttemptNumber}
        onClose={() => setModalType(null)}
        onBack={returnToHistory}
        onSelectAttempt={openAttemptDetail}
        onConfirmStatusChange={confirmStatusChange}
      />
    </div>
  )
}

export default Users
