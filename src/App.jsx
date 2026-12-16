import { useState, useEffect } from 'react'
import './App.css'

const initialRequests = [
  {
    id: 1,
    resourceName: "JavaScript Programming Book",
    borrower: "Daniel",
    startDate: "2026-12-15",
    endDate: "2026-12-18",
    status: "Pending"
  },
  {
    id: 2,
    resourceName: "Scientific Calculator",
    borrower: "Grace",
    startDate: "2026-12-16",
    endDate: "2026-12-17",
    status: "Pending"
  },
  {
    id: 3,
    resourceName: "HP Laptop",
    borrower: "Brian",
    startDate: "2026-12-10",
    endDate: "2026-12-12",
    status: "Approved"
  }
]

function App() {
  const [resources, setResources] = useState([])
  const [loadingResources, setLoadingResources] = useState(true)
  const [resourceError, setResourceError] = useState('')

  useEffect(() => {
    fetch("http://localhost:3000/resources")
      .then(response => {
        if (!response.ok) {
          throw new Error("Could not load resources")
        }
        return response.json()
      })
      .then(data => setResources(data))
      .catch(() => setResourceError("Could not load resources. Is the backend running?"))
      .finally(() => setLoadingResources(false))
  }, [])

  const [searchTerm, setSearchTerm] = useState('')
  const [requests, setRequests] = useState(initialRequests)
  const [selectedResource, setSelectedResource] = useState(null)
  const [showRequestForm, setShowRequestForm] = useState(false)
const [startDate, setStartDate] = useState('')
const [endDate, setEndDate] = useState('')
const [requestSubmitted, setRequestSubmitted] = useState(false)
const [selectedCategory, setSelectedCategory] = useState('All')
const [borrowerName, setBorrowerName] = useState('')

const updateRequestStatus = (id, newStatus) => {
  setRequests((previousRequests) =>
    previousRequests.map((request) =>
      request.id === id ? { ...request, status: newStatus } : request
    )
  )
}

const filteredResources = resources.filter((resource) => {
  const matchesSearch = resource.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase())

  const matchesCategory =
    selectedCategory === 'All' ||
    resource.category === selectedCategory

  return matchesSearch && matchesCategory
})

  return (
    <div className="app">
      <header className="navbar">
        <h2 className="logo">ShareHub<span>.</span></h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#resources">Resources</a>
          <a href="#about">About</a>
        </nav>

        <button className="login-button">Login</button>
      </header>

      <main id="home" className="hero">
        <p className="subtitle">SHARE MORE. OWN LESS.</p>

        <h1>
          Your community,
          <br />
          <span>your resources.</span>
        </h1>

        <p className="description">
          Borrow what you need and share what you have.
          Connect with people in your community and make
          useful resources accessible to everyone.
        </p>

        <div className="hero-buttons">
          <a href="#resources" className="primary-button">
            Explore Resources
          </a>

          <a href="#about" className="secondary-button">
            Learn More
          </a>
        </div>
      </main>

      <section id="resources" className="resource-section">
  <h2>Explore Resources</h2>
  <p>Find something useful in your community.</p>

  <div className="search-controls">
  <input
    type="text"
    placeholder="Search for a resource..."
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
  />

  <select
    value={selectedCategory}
    onChange={(event) => setSelectedCategory(event.target.value)}
  >
    <option value="All">All Categories</option>
    <option value="Books">Books</option>
    <option value="Electronics">Electronics</option>
    <option value="Computers">Computers</option>
  </select>
</div>

  {selectedResource ? (
  <div className="resource-details">
    <button
      className="back-button"
      onClick={() => setSelectedResource(null)}
    >
      ← Back to Resources
    </button>

    <p className="category">
      {selectedResource.category}
    </p>

    <h2>{selectedResource.name}</h2>

    <div className="details-info">
      <p>
        <strong>Owner:</strong> {selectedResource.owner}
      </p>

      <p>
        <strong>Location:</strong> {selectedResource.location}
      </p>

      <p>
        <strong>Availability:</strong> {selectedResource.status}
      </p>
    </div>

    <button 
      className="view-button"
      onClick={() => {
        setShowRequestForm(true)
        setRequestSubmitted(false)
      }}
    >
      Request to Borrow
    </button>

    {showRequestForm && (
  <div className="borrow-form">
    <h3>Borrowing Request</h3>

    {requestSubmitted ? (
      <p className="success-message">
        Your borrowing request has been submitted!
      </p>
    ) : (

      <form
        onSubmit={(event) => {
  event.preventDefault()

  const newRequest = {
    id: Date.now(),
    resourceName: selectedResource.name,
    borrower: borrowerName,
    startDate: startDate,
    endDate: endDate,
    status: "Pending"
  }

  setRequests((previousRequests) => [
    ...previousRequests,
    newRequest
  ])

  setRequestSubmitted(true)
  setBorrowerName('')
}}
      >
<div className="form-group">
  <label>Your Name</label>
  <input
    type="text"
    value={borrowerName}
    onChange={(event) => setBorrowerName(event.target.value)}
    placeholder="Enter your name"
    required
  />
</div>


        <label>Borrowing start date</label>

        <input
          type="date"
          value={startDate}
          onChange={(event) => setStartDate(event.target.value)}
          required
        />

        <label>Expected return date</label>

        <input
          type="date"
          value={endDate}
          onChange={(event) => setEndDate(event.target.value)}
          min={startDate || undefined}
          required
        />

        <button type="submit" className="view-button">
          Submit Request
        </button>
      </form>
    )}
  </div>
)}

  </div>
) : (
  <>
    <div className="resource-grid">
      {filteredResources.map((resource) => (
        <div className="resource-card" key={resource.id}>
          <span className="category">
            {resource.category}
          </span>

          <h3>{resource.name}</h3>

          <p>Owner: {resource.owner}</p>
          <p>Location: {resource.location}</p>

          <span className="status">
            {resource.status}
          </span>

          <button
            className="view-button"
            onClick={() => setSelectedResource(resource)}
          >
            View Details
          </button>
        </div>
      ))}
    </div>

    {loadingResources && <p>Loading resources...</p>}
    {resourceError && <p>{resourceError}</p>}
    {!loadingResources && !resourceError && filteredResources.length === 0 && (
      <p>No resources found. Try another search.</p>
    )}
  </>
)}
</section>

<section className="requests-section" id="requests">
  <h2>Incoming Borrowing Requests</h2>
  <p>Manage requests from people in your community.</p>

  <div className="request-list">
    {requests.map((request) => (
      <div className="request-card" key={request.id}>

        <h3>{request.resourceName}</h3>

        <p>Borrower: {request.borrower}</p>
        <p>From: {request.startDate}</p>
        <p>Until: {request.endDate}</p>

        <span className={`request-status ${request.status.toLowerCase()}`}>
          {request.status}
        </span>

        {request.status === "Pending" && (
          <div className="request-actions">
            <button
              className="approve-button"
              onClick={() =>
                updateRequestStatus(request.id, "Approved")
              }
            >
              Approve
            </button>

            <button
              className="reject-button"
              onClick={() =>
                updateRequestStatus(request.id, "Rejected")
              }
            >
              Reject
            </button>
          </div>
        )}

      </div>
    ))}
  </div>
</section>

      <footer id="about">
        <p>© 2026 ShareHub. Built by Group 5.</p>
      </footer>
    </div>
  )
}

export default App