import { useEffect, useState } from 'react'
import { CustomSelect } from '../components/CustomSelect'
import { PageHero } from '../components/Layout'
import { jobs, serviceAreas, whatsappUrl } from '../data/siteData'
import { getCurrentSession, sendPhoneOtp, signOut, verifyPhoneOtp } from '../lib/auth'
import { getCustomerProfile, getMyBookings, upsertCustomerProfile } from '../lib/database'

export function CustomerDashboard({ showToast }) {
  const [fullName, setFullName] = useState('')
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    getCurrentSession().then(({ data }) => {
      setSession(data.session)
      setPhone(data.session?.user?.phone ? `+${data.session.user.phone}` : '')
    })
  }, [])

  useEffect(() => {
    if (!session) return

    async function loadCustomerData() {
      const { data: profileData } = await getCustomerProfile()
      const { data: bookingData } = await getMyBookings()

      setProfile(profileData)
      setBookings(bookingData ?? [])
    }

    loadCustomerData()
  }, [session])

  const requestOtp = async () => {
    setAuthError('')

    if (!fullName.trim() || !address.trim()) {
      setAuthError('Please enter your name and address before requesting OTP.')
      return
    }

    if (!phone.trim().startsWith('+')) {
      setAuthError('Use international format, for example +919119996903.')
      return
    }

    setLoading(true)
    const { error } = await sendPhoneOtp(phone.trim())
    setLoading(false)

    if (error) {
      setAuthError(error.message)
      return
    }

    setOtpSent(true)
    showToast('OTP sent to your phone.')
  }

  const verifyOtp = async () => {
    setAuthError('')

    if (!otp.trim()) {
      setAuthError('Enter the OTP you received.')
      return
    }

    setLoading(true)
    const { data, error } = await verifyPhoneOtp(phone.trim(), otp.trim())
    setLoading(false)

    if (error) {
      setAuthError(error.message)
      return
    }

    const verifiedPhone = data.session?.user?.phone ? `+${data.session.user.phone}` : phone.trim()
    await upsertCustomerProfile({
      phone: verifiedPhone,
      fullName: fullName.trim(),
      address: address.trim(),
    })
    setSession(data.session)
    showToast('Login successful.')
  }

  const handleSignOut = async () => {
    await signOut()
    setSession(null)
    setProfile(null)
    setBookings([])
    setOtp('')
    setOtpSent(false)
    showToast('Signed out.')
  }

  if (session) {
    const customerPhone = profile?.phone || (session.user?.phone ? `+${session.user.phone}` : phone)

    return (
      <PageHero title="Customer Profile" text="View your account, bookings, service support, and invoice access.">
        <section className="section-shell section-block customer-profile">
          <div className="profile-card">
            <div className="profile-avatar">PF</div>
            <div>
              <span className="eyebrow">Verified Customer</span>
              <h2>{profile?.full_name || 'Customer Profile'}</h2>
              <p>{customerPhone}</p>
              {profile?.address && <p>{profile.address}</p>}
            </div>
            <button className="btn btn-outline" onClick={handleSignOut} type="button">
              Sign Out
            </button>
          </div>

          <div className="profile-grid">
            <article className="profile-panel">
              <h3>Bookings</h3>
              {bookings.length > 0 ? (
                bookings.slice(0, 3).map((booking) => (
                  <div className="mini-booking" key={booking.id}>
                    <strong>{booking.appliance}</strong>
                    <span>{booking.status}</span>
                  </div>
                ))
              ) : (
                <>
                  <p>Your booking history will appear here after your first service request.</p>
                  <span className="empty-state">No bookings yet</span>
                </>
              )}
            </article>
            <article className="profile-panel">
              <h3>Invoices</h3>
              <p>Downloadable invoices will be available after completed repairs.</p>
              <span className="empty-state">No invoices yet</span>
            </article>
            <article className="profile-panel">
              <h3>Support</h3>
              <p>Need help with an active or past service request?</p>
              <a className="btn btn-whatsapp full" href={whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp Support
              </a>
            </article>
          </div>
        </section>
      </PageHero>
    )
  }

  return (
    <PageHero title="Customer Login" text="Access your bookings, technician updates, invoices, and WhatsApp support securely.">
      <section className="section-shell section-block customer-auth">
        <div className="login-card customer-login-card">
          <span className="eyebrow">Secure Access</span>
          <h2>Customer Login</h2>
          <p>Enter your details, verify your phone, and access your service profile.</p>
          <label>
            Customer name
            <input
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Full name"
              type="text"
              value={fullName}
            />
          </label>
          <label>
            Address
            <textarea
              onChange={(event) => setAddress(event.target.value)}
              placeholder="House number, area, city"
              value={address}
            ></textarea>
          </label>
          <label>
            Phone number
            <input
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+919119996903"
              type="tel"
              value={phone}
            />
          </label>
          {otpSent && (
            <label>
              OTP
              <input
                inputMode="numeric"
                onChange={(event) => setOtp(event.target.value)}
                placeholder="Enter 6-digit OTP"
                value={otp}
              />
            </label>
          )}
          {authError && <p className="form-error">{authError}</p>}
          <button
            className="btn btn-primary full"
            disabled={loading}
            onClick={otpSent ? verifyOtp : requestOtp}
            type="button"
          >
            {loading ? 'Please wait...' : otpSent ? 'Verify OTP' : 'Send OTP'}
          </button>
        </div>
        <aside className="customer-login-side">
          <h3>What you can manage</h3>
          <p>Bookings, technician assignment, service status, invoice downloads, and support.</p>
          <a className="btn btn-whatsapp full" href={whatsappUrl} target="_blank" rel="noreferrer">
            Need help on WhatsApp
          </a>
        </aside>
      </section>
    </PageHero>
  )
}

export function TechnicianPanel() {
  return (
    <PageHero title="Technician Panel" text="Privacy-safe job cards show only service details needed by field technicians.">
      <section className="section-shell section-block">
        <div className="job-grid">
          {jobs.map((job) => (
            <article className="job-card" key={job.id}>
              <div>
                <strong>{job.id}</strong>
                <span className={`pill ${job.status.toLowerCase().replace(' ', '-')}`}>
                  {job.status}
                </span>
              </div>
              <div className="qr-box">{job.id.slice(-4)}</div>
              <p>Appliance: {job.appliance}</p>
              <p>Service: {job.service}</p>
              <p>Area: {job.area}</p>
              <p>Slot: {job.slot}</p>
              <button className="btn btn-primary full" type="button">
                Update Status
              </button>
            </article>
          ))}
        </div>
      </section>
    </PageHero>
  )
}

export function AdminDashboard() {
  const [areaFilter, setAreaFilter] = useState('')
  const [applianceFilter, setApplianceFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const totalRevenue = jobs.reduce((sum, job) => sum + job.bill, 0)
  const pendingJobs = jobs.filter((job) => job.status === 'Pending').length
  const activeJobs = jobs.filter((job) => job.status === 'In Progress').length
  const completedJobs = jobs.filter((job) => job.status === 'Done').length

  return (
    <PageHero title="Admin Dashboard" text="Full job management view with filters, technician assignment, status, parts, and billing.">
      <section className="section-shell section-block admin-dashboard">
        <div className="admin-topbar">
          <div>
            <span className="eyebrow">Operations Control</span>
            <h2>Service command center</h2>
            <p>Track bookings, assign technicians, review parts, and confirm customer billing.</p>
          </div>
          <button className="btn btn-primary" type="button">
            + New Job
          </button>
        </div>

        <div className="admin-metrics">
          <MetricCard label="Total Jobs" value={jobs.length} note="Today and upcoming" />
          <MetricCard label="Pending" value={pendingJobs} note="Needs assignment" tone="warning" />
          <MetricCard label="In Progress" value={activeJobs} note="Technician on job" tone="info" />
          <MetricCard label="Completed" value={completedJobs} note="Ready to close" tone="success" />
          <MetricCard label="Revenue" value={`₹${totalRevenue}`} note="Demo invoice total" />
        </div>

        <div className="admin-layout">
          <aside className="admin-sidebar">
            <h3>Filters</h3>
            <label>
              Area
              <CustomSelect
                name="area"
                options={serviceAreas.slice(0, 12)}
                placeholder="All areas"
                value={areaFilter}
                onChange={(_, value) => setAreaFilter(value)}
              />
            </label>
            <label>
              Appliance
              <CustomSelect
                name="appliance"
                options={['AC', 'Fridge', 'Washing Machine', 'Water Purifier']}
                placeholder="All appliances"
                value={applianceFilter}
                onChange={(_, value) => setApplianceFilter(value)}
              />
            </label>
            <label>
              Status
              <CustomSelect
                name="status"
                options={['Pending', 'In Progress', 'Done']}
                placeholder="All status"
                value={statusFilter}
                onChange={(_, value) => setStatusFilter(value)}
              />
            </label>
            <div className="admin-note">
              <strong>Privacy reminder</strong>
              <p>Customer phone and full address stay visible only in admin view.</p>
            </div>
          </aside>

          <div className="admin-main">
            <div className="admin-section-head">
              <div>
                <h3>Job Management</h3>
                <p>Assign field team, update status, and review cost breakdown.</p>
              </div>
              <input placeholder="Search job, customer, area" />
            </div>
            <div className="admin-table">
              <div className="admin-row admin-row-head">
                <strong>Job</strong>
                <strong>Customer</strong>
                <strong>Address</strong>
                <strong>Service</strong>
                <strong>Technician</strong>
                <strong>Parts</strong>
                <strong>Total</strong>
                <strong>Status</strong>
              </div>
              {jobs.map((job) => (
                <div className="admin-row" key={job.id}>
                  <strong>{job.id}</strong>
                  <span>
                    {job.customer}
                    <small>{job.phone}</small>
                  </span>
                  <span>{job.address}</span>
                  <span>
                    {job.appliance}
                    <small>{job.issue}</small>
                  </span>
                  <span>
                    {job.technician}
                    <small>{job.slot}</small>
                  </span>
                  <span>{job.parts}</span>
                  <strong>₹{job.bill}</strong>
                  <span className={`pill ${job.status.toLowerCase().replace(' ', '-')}`}>
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageHero>
  )
}

function MetricCard({ label, value, note, tone = '' }) {
  return (
    <article className={`metric-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </article>
  )
}
