import React, { useMemo, useState } from 'react'
import { CheckCircle2, XCircle, Shuffle, RotateCcw, BookOpen, Trophy } from 'lucide-react'

const tutorial3 = [
  {
    id: 't3-1',
    section: 'Tutorial 3',
    question: 'Which transparency hides multiple copies of data?',
    options: ['Access transparency', 'Replication transparency', 'Concurrency transparency', 'Migration transparency'],
    answer: 'Replication transparency',
  },
  {
    id: 't3-2',
    section: 'Tutorial 3',
    question: 'Which scenario illustrates a stateless server?',
    options: [
      'A database server that maintains active transactions for clients',
      'An HTTP server that handles each request independently and responds without tracking previous requests',
      'A web server that stores each user’s login session in memory',
      'A multiplayer game server that keeps player positions in memory',
    ],
    answer: 'An HTTP server that handles each request independently and responds without tracking previous requests',
  },
  {
    id: 't3-3',
    section: 'Tutorial 3',
    question: 'When a single key is used to both encrypt and decrypt messages in a distributed system, which type of encryption is being employed?',
    options: ['Public-key encryption', 'Symmetric encryption', 'Hashing', 'One-time pad'],
    answer: 'Symmetric encryption',
  },
  {
    id: 't3-4',
    section: 'Tutorial 3',
    question: 'In distributed systems, a lightweight process that shares memory with other processes is called a ____.',
    options: ['Program', 'Job', 'Task queue', 'Thread'],
    answer: 'Thread',
  },
  {
    id: 't3-5',
    section: 'Tutorial 3',
    question: 'For protecting files, databases, and services from unauthorized access while maintaining confidentiality, integrity, and availability, which concept is the primary goal?',
    options: ['Increasing disk storage', 'Security', 'Improving CPU performance', 'Synchronizing clocks'],
    answer: 'Security',
  },
  {
    id: 't3-6',
    section: 'Tutorial 3',
    question: 'Which type of failure occurs when a server successfully performs its work but fails to send a response to the client?',
    options: ['Crash failure', 'Response failure', 'Timing failure', 'Omission failure'],
    answer: 'Omission failure',
  },
  {
    id: 't3-7',
    section: 'Tutorial 3',
    question: 'Which server design improves scalability by allowing multiple requests to be handled simultaneously?',
    options: ['Single-threaded model', 'Concurrent (multithreaded) model', 'Centralized model', 'Iterative model'],
    answer: 'Concurrent (multithreaded) model',
  },
  {
    id: 't3-8',
    section: 'Tutorial 3',
    question: 'Which of the following is an indirect communication model in distributed systems?',
    options: ['Direct function calls', 'Single-threaded execution', 'Message passing via mailboxes or ports', 'Shared memory access only'],
    answer: 'Message passing via mailboxes or ports',
  },
  {
    id: 't3-9',
    section: 'Tutorial 3',
    question: 'Communication can generally be classified into which two main categories based on whether the sender waits for the receiver to acknowledge the message or continues execution independently?',
    options: ['CPU-bound or I/O-bound', 'Synchronous or asynchronous', 'Hardware or software only', 'Manual or automatic'],
    answer: 'Synchronous or asynchronous',
  },
  {
    id: 't3-10',
    section: 'Tutorial 3',
    question: 'Which cryptographic mechanism provides proof of data origin and ensures that the content has not been altered?',
    options: ['Token', 'Digital signature', 'Firewall', 'Cipher'],
    answer: 'Digital signature',
  },
  {
    id: 't3-11',
    section: 'Tutorial 3',
    question: 'What is the primary method through which independent nodes or processes communicate and coordinate their actions in a distributed system?',
    options: ['Direct CPU access', 'Shared memory', 'USB connection', 'Message passing'],
    answer: 'Message passing',
  },
  {
    id: 't3-12',
    section: 'Tutorial 3',
    question: 'Which type of naming scheme is flat and unstructured, where names have no hierarchy?',
    options: ['Hierarchical naming', 'Location-dependent naming', 'Contextual naming', 'Flat naming'],
    answer: 'Flat naming',
  },
  {
    id: 't3-13',
    section: 'Tutorial 3',
    question: 'Which type of communication in distributed systems involves using remote procedure calls, where a process can invoke a procedure on a remote node as if it were local?',
    options: ['Object-based communication', 'File-based only', 'Broadcast only', 'Shared memory'],
    answer: 'Object-based communication',
  },
  {
    id: 't3-14',
    section: 'Tutorial 3',
    question: 'In clock synchronization, which protocol is used to synchronize physical clocks across distributed nodes over a network?',
    options: ['NTP', 'HTTP', 'TCP', 'FTP'],
    answer: 'NTP',
  },
  {
    id: 't3-15',
    section: 'Tutorial 3',
    question: 'In distributed systems, a trusted third-party authority that issues certificates to verify the identity of users, servers, or devices is called a:',
    options: ['Proxy server', 'Certificate Authority (CA)', 'Firewall', 'Token'],
    answer: 'Certificate Authority (CA)',
  },
  {
    id: 't3-16',
    section: 'Tutorial 3',
    question: 'Which type of clock in most computers uses a quartz crystal oscillator capable of producing a very high and stable frequency?',
    options: ['Hardware clock / Real-Time Clock (RTC)', 'Software timer', 'Network clock', 'System clock (CPU clock)'],
    answer: 'Hardware clock / Real-Time Clock (RTC)',
  },
  {
    id: 't3-17',
    section: 'Tutorial 3',
    question: 'An attack in which an attacker intercepts or modifies communication between two legitimate parties without their knowledge is called:',
    options: ['Phishing', 'Denial-of-service', 'Man-in-the-middle (MITM)', 'Brute-force'],
    answer: 'Man-in-the-middle (MITM)',
  },
  {
    id: 't3-18',
    section: 'Tutorial 3',
    question: 'Which coordinator election algorithm selects the process with the highest ID as the new coordinator?',
    options: ['Token-based algorithm', 'Centralized algorithm', 'Bully algorithm', 'Ring algorithm'],
    answer: 'Bully algorithm',
  },
  {
    id: 't3-19',
    section: 'Tutorial 3',
    question: 'Which communication primitive is often used for remote procedure calls (RPC) between distributed processes?',
    options: ['Shared variables', 'Message passing', 'CPU interrupts', 'Disk storage'],
    answer: 'Message passing',
  },
  {
    id: 't3-20',
    section: 'Tutorial 3',
    question: 'Which type of replication keeps all copies of data consistent at all times, often requiring immediate update propagation?',
    options: ['Synchronous replication', 'Asynchronous replication', 'Partial replication', 'Lazy replication'],
    answer: 'Synchronous replication',
  },
  {
    id: 't3-21',
    section: 'Tutorial 3',
    question: 'Which type of replica is created by the server to enhance performance or availability across the network?',
    options: ['Lazy replica', 'Primary replica', 'Client-initiated replica', 'Server-initiated replica'],
    answer: 'Server-initiated replica',
  },
  {
    id: 't3-22',
    section: 'Tutorial 3',
    question: 'In the context of scalability, what is meant by vertical scaling (scaling up)?',
    options: [
      'Distributing the workload across multiple geographical regions',
      'Adding more machines to the existing distributed system cluster',
      'Hiding the communication latency between different distributed nodes',
      'Replacing a resource with a more powerful version, such as adding more RAM',
    ],
    answer: 'Replacing a resource with a more powerful version, such as adding more RAM',
  },
  {
    id: 't3-23',
    section: 'Tutorial 3',
    question: 'Which mechanism provides verification of data integrity and origin without revealing the content itself, often using one-way functions?',
    options: ['Symmetric key', 'Firewall', 'Access token', 'Hash function'],
    answer: 'Hash function',
  },
  {
    id: 't3-24',
    section: 'Tutorial 3',
    question: 'In distributed systems, authentication is primarily concerned with:',
    options: [
      'Verifying the identity of entities communicating in the system',
      'Managing distributed file storage',
      'Controlling CPU scheduling',
      'Compressing messages for faster transmission',
    ],
    answer: 'Verifying the identity of entities communicating in the system',
  },
  {
    id: 't3-25',
    section: 'Tutorial 3',
    question: 'Which coordination approach uses a unique token to grant permission to enter the critical section?',
    options: ['Centralized algorithm', 'Token-based algorithm', 'Lamport timestamps', 'Ricart-Agrawala'],
    answer: 'Token-based algorithm',
  },
  {
    id: 't3-26',
    section: 'Tutorial 3',
    question: 'Which of the following is a common cause of communication failures in distributed systems?',
    options: ['Network crashes', 'Client-side UI', 'Fast CPU', 'Local disk errors only'],
    answer: 'Network crashes',
  },
  {
    id: 't3-27',
    section: 'Tutorial 3',
    question: 'To protect data in transit across a network from being intercepted or read by unauthorized parties, which security mechanism is typically applied in distributed systems?',
    options: ['Digital signatures', 'Encryption', 'Auditing', 'Access control'],
    answer: 'Encryption',
  },
  {
    id: 't3-28',
    section: 'Tutorial 3',
    question: 'In an object-based distributed architecture (e.g., RPC/RMI style), communication is typically:',
    options: ['Shared-memory based', 'Message-broadcast oriented', 'File-transfer only', 'Based on remote method invocation'],
    answer: 'Based on remote method invocation',
  },
  {
    id: 't3-29',
    section: 'Tutorial 3',
    question: 'In modern distributed software development, microservices architecture is characterized by which approach?',
    options: ['One large monolithic application', 'No APIs', 'Single deployment unit', 'Independent small services'],
    answer: 'Independent small services',
  },
  {
    id: 't3-30',
    section: 'Tutorial 3',
    question: 'If a distributed system uses two different keys for encryption and decryption, where one key is public and the other private, this type of encryption is called:',
    options: ['Symmetric encryption', 'Asymmetric (public-key) encryption', 'Hashing', 'Token-based encryption'],
    answer: 'Asymmetric (public-key) encryption',
  },
  {
    id: 't3-31',
    section: 'Tutorial 3',
    question: 'Which naming scheme is widely used in DNS (Domain Name System)?',
    options: ['Attribute-based naming', 'Flat naming', 'Structured naming', 'Hierarchical naming'],
    answer: 'Hierarchical naming',
  },
  {
    id: 't3-32',
    section: 'Tutorial 3',
    question: 'What is the difference between a name and an identifier in distributed systems?',
    options: [
      'Identifiers cannot be used in distributed systems',
      'Names are shorter than identifiers',
      'A name is human-readable, while an identifier uniquely identifies an object',
      'A name is a physical location, an identifier is logical',
    ],
    answer: 'A name is human-readable, while an identifier uniquely identifies an object',
  },
  {
    id: 't3-33',
    section: 'Tutorial 3',
    question: '____ transparency hides the physical location of a resource.',
    options: ['Access', 'Replication', 'Location', 'Failure'],
    answer: 'Location',
  },
  {
    id: 't3-34',
    section: 'Tutorial 3',
    question: 'Which term describes multiple processes executing on different nodes that cooperate to perform a task?',
    options: ['Distributed computation', 'Centralized processing', 'Local computation only', 'Single-threaded execution'],
    answer: 'Distributed computation',
  },
  {
    id: 't3-35',
    section: 'Tutorial 3',
    question: 'Which of the following is a direct communication model in distributed systems?',
    options: [
      'CPU scheduler broadcasts tasks',
      'Only local threads communicate',
      'Processes send messages directly to another process using its unique identifier',
      'Processes send messages via a shared file system',
    ],
    answer: 'Processes send messages directly to another process using its unique identifier',
  },
  {
    id: 't3-36',
    section: 'Tutorial 3',
    question: 'Which distributed consensus algorithm is designed to handle crash failures in asynchronous systems?',
    options: ['Bully algorithm', 'Paxos', 'Ricart-Agrawala', 'Lamport clock'],
    answer: 'Paxos',
  },
  {
    id: 't3-37',
    section: 'Tutorial 3',
    question: 'Which replication method allows updates to be propagated later, not immediately, potentially causing temporary inconsistencies?',
    options: ['Primary-backup replication', 'Asynchronous replication', 'Active replication', 'Synchronous replication'],
    answer: 'Asynchronous replication',
  },
  {
    id: 't3-38',
    section: 'Tutorial 3',
    question: 'Service-oriented architecture (SOA) primarily emphasizes which design principle, focusing on modular, reusable services that can be combined and orchestrated to build complex applications?',
    options: ['Tight coupling', 'Reusable services', 'Single application', 'No communication'],
    answer: 'Reusable services',
  },
  {
    id: 't3-39',
    section: 'Tutorial 3',
    question: 'A distributed system is a collection of ____ computers.',
    options: ['Virtual', 'Single', 'Centralized', 'Independent'],
    answer: 'Independent',
  },
  {
    id: 't3-40',
    section: 'Tutorial 3',
    question: 'Which of the following best describes coordination in distributed systems?',
    options: [
      'Ensuring processes work together in a consistent and orderly manner',
      'Formatting disks',
      'Storing data on a single node',
      'Synchronizing the CPU speed',
    ],
    answer: 'Ensuring processes work together in a consistent and orderly manner',
  },
  {
    id: 't3-41',
    section: 'Tutorial 3',
    question: 'Which replication setup organizes all identical replicas as peers, used by both active replication and quorum-based protocols?',
    options: ['Flat-group replication', 'Hierarchical replication', 'Primary-backup replication', 'Client-initiated replication'],
    answer: 'Flat-group replication',
  },
  {
    id: 't3-42',
    section: 'Tutorial 3',
    question: 'Which consistency model in distributed systems weakens sequential consistency by distinguishing between causally related and unrelated events?',
    options: ['Eventual consistency', 'Causal consistency', 'Sequential consistency', 'Strong consistency'],
    answer: 'Causal consistency',
  },
  {
    id: 't3-43',
    section: 'Tutorial 3',
    question: 'Which concept in distributed systems is concerned with finding the best locations to place a server that can host all or part of a data store?',
    options: ['Load balancing', 'Caching strategy', 'Replica-server placement', 'Content placement'],
    answer: 'Replica-server placement',
  },
  {
    id: 't3-44',
    section: 'Tutorial 3',
    question: 'Which type of logical clock can detect concurrent events as well as causal relationships?',
    options: ['Vector clocks', 'Physical clocks', 'Centralized clocks', 'Lamport clocks'],
    answer: 'Vector clocks',
  },
  {
    id: 't3-45',
    section: 'Tutorial 3',
    question: 'What is the role of middleware, which acts as a software layer that sits between applications and the operating system to simplify communication and integration across heterogeneous nodes?',
    options: ['CPU scheduler', 'Network cable', 'Hardware component', 'Software layer between applications and OS'],
    answer: 'Software layer between applications and OS',
  },
  {
    id: 't3-46',
    section: 'Tutorial 3',
    question: 'In a reliable message-passing distributed system, which guarantees can typically be provided to ensure that messages are delivered correctly and exactly once between communicating nodes?',
    options: ['Messages are never duplicated', 'Messages are never delivered', 'Messages may be lost', 'Messages arrive at most once'],
    answer: 'Messages arrive at most once',
  },
  {
    id: 't3-47',
    section: 'Tutorial 3',
    question: 'Which of the following consensus problems requires all non-faulty processes to agree on the same value despite failures?',
    options: ['Distributed consensus', 'Mutual exclusion', 'Leader rotation', 'Token passing'],
    answer: 'Distributed consensus',
  },
  {
    id: 't3-48',
    section: 'Tutorial 3',
    question: 'Heterogeneity in distributed systems refers to:',
    options: [
      'Only different database systems',
      'Identical hardware everywhere',
      'Different hardware, OS, networks, and programming languages',
      'Only different user interfaces',
    ],
    answer: 'Different hardware, OS, networks, and programming languages',
  },
  {
    id: 't3-49',
    section: 'Tutorial 3',
    question: 'In a transient communication system, what happens if a router cannot deliver a message?',
    options: [
      'It forwards the message back to the sender',
      'It drops the message',
      'It retries indefinitely until delivery succeeds',
      'It automatically stores the message permanently',
    ],
    answer: 'It drops the message',
  },
  {
    id: 't3-50',
    section: 'Tutorial 3',
    question: 'In LDAP directory services, what is the collection of all directory entries called?',
    options: ['Directory Node List', 'Directory Information Base', 'Directory Storage Unit', 'Directory Table'],
    answer: 'Directory Information Base',
  },
  {
    id: 't3-51',
    section: 'Tutorial 3',
    question: 'Size, geographic, and ____ scalability are three types of scalability.',
    options: ['Performance', 'Hardware', 'Administrative', 'Network'],
    answer: 'Administrative',
  },
  {
    id: 't3-52',
    section: 'Tutorial 3',
    question: 'Which of the following is true about attribute-based naming?',
    options: [
      'Names depend on location',
      'Names are arbitrary and unstructured',
      'Names are based on resource properties or attributes',
      'Names are numeric only',
    ],
    answer: 'Names are based on resource properties or attributes',
  },
]

function shuffleArray(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      className={`toggle ${checked ? 'toggle-on' : ''}`}
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    >
      <span className="toggle-thumb" />
    </button>
  )
}

function ProgressBar({ value }) {
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  )
}

export default function App() {
  const [shuffleQuestions, setShuffleQuestions] = useState(true)
  const [shuffleAnswers, setShuffleAnswers] = useState(true)
  const [seed, setSeed] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showAnswers, setShowAnswers] = useState({})

  const baseQuestions = useMemo(() => tutorial3, [])

  const questions = useMemo(() => {
    const qs = shuffleQuestions ? shuffleArray(baseQuestions) : [...baseQuestions]
    return qs.map((q) => ({
      ...q,
      renderedOptions: shuffleAnswers ? shuffleArray(q.options) : [...q.options],
    }))
  }, [baseQuestions, shuffleQuestions, shuffleAnswers, seed])

  const correctCount = questions.filter((q) => selectedAnswers[q.id] === q.answer).length
  const attemptedCount = questions.filter((q) => selectedAnswers[q.id]).length
  const progress = questions.length ? Math.round((attemptedCount / questions.length) * 100) : 0

  const resetQuiz = () => {
    setSelectedAnswers({})
    setShowAnswers({})
    setSeed((s) => s + 1)
  }

  const handleSelect = (qid, option) => {
    setSelectedAnswers((prev) => ({ ...prev, [qid]: option }))
    setShowAnswers((prev) => ({ ...prev, [qid]: true }))
  }

  const getOptionClass = (q, option) => {
    const picked = selectedAnswers[q.id]
    const revealed = showAnswers[q.id]
    if (!revealed) return 'option'
    if (option === q.answer) return 'option option-correct'
    if (picked === option && option !== q.answer) return 'option option-wrong'
    return 'option option-muted'
  }

  return (
    <div className="page">
      <div className="container">
        <header className="hero">
          <div>
            <h1>Distributed Systems Quiz</h1>
            <p>Tutorial 3 practice with shuffled questions, shuffled answers, instant feedback, and score tracking.</p>
          </div>
          <div className="hero-badges">
            <span className="badge">{questions.length} Questions</span>
            <span className="badge">{correctCount} Correct</span>
          </div>
        </header>

        <div className="layout">
          <aside className="panel sticky-panel">
            <div className="panel-title"><BookOpen size={18} /> Quiz Controls</div>

            <div className="control-box">
              <div className="control-row">
                <span>Shuffle questions</span>
                <Toggle checked={shuffleQuestions} onChange={setShuffleQuestions} />
              </div>
              <div className="control-row">
                <span>Shuffle answers</span>
                <Toggle checked={shuffleAnswers} onChange={setShuffleAnswers} />
              </div>
            </div>

            <div>
              <div className="progress-label">
                <span>Progress</span>
                <span>{attemptedCount}/{questions.length}</span>
              </div>
              <ProgressBar value={progress} />
            </div>

            <div className="button-stack">
              <button className="btn btn-primary" onClick={() => setSeed((s) => s + 1)}>
                <Shuffle size={16} /> Reshuffle
              </button>
              <button className="btn btn-outline" onClick={resetQuiz}>
                <RotateCcw size={16} /> Reset Answers
              </button>
            </div>

            <div className="score-box">
              <div className="score-title"><Trophy size={16} /> Score</div>
              <div className="score-value">{correctCount} / {questions.length}</div>
              <p>Correct answers based on your current selections.</p>
            </div>
          </aside>

          <main className="questions">
            {questions.map((q, index) => {
              const picked = selectedAnswers[q.id]
              const isCorrect = picked === q.answer
              const revealed = showAnswers[q.id]

              return (
                <section className="panel question-card" key={q.id}>
                  <div className="question-badges">
                    <span className="badge badge-light">Q{index + 1}</span>
                    <span className="badge">{q.section}</span>
                  </div>

                  <h2>{q.question}</h2>

                  <div className="option-list">
                    {q.renderedOptions.map((option) => {
                      const disabled = !!picked
                      return (
                        <button
                          key={option}
                          className={getOptionClass(q, option)}
                          onClick={() => handleSelect(q.id, option)}
                          disabled={disabled}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>

                  {revealed && (
                    <div className={`feedback ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
                      {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                      <div>
                        <strong>{isCorrect ? 'Correct' : 'Incorrect'}</strong>
                        {!isCorrect && <p>Correct answer: {q.answer}</p>}
                      </div>
                    </div>
                  )}
                </section>
              )
            })}
          </main>
        </div>
      </div>
    </div>
  )
}
