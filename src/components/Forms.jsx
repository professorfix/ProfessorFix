import { useState } from 'react'
import { CustomSelect } from './CustomSelect'

const applianceOptions = [
  'Air Conditioner (AC)',
  'Refrigerator',
  'Washing Machine',
  'Water Purifier',
  'Installation',
  'Other',
]

const serviceTypeOptions = [
  'Repair',
  'Installation',
  'Servicing',
  'Cleaning',
  'Spare Parts Replacement',
  'AMC',
]

const timeSlotOptions = [
  'Morning (8AM - 12PM)',
  'Afternoon (12PM - 5PM)',
  'Evening (5PM - 8PM)',
  'ASAP',
]

const contactServiceOptions = [
  'AC Repair',
  'Fridge Repair',
  'Washing Machine Repair',
  'Water Purifier Repair',
]

export function BookingForm({ showToast, compact = false }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    appliance: '',
    serviceType: '',
    date: '',
    time: '',
    message: '',
  })

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  const updateSelect = (name, value) => setForm({ ...form, [name]: value })

  const submit = (event) => {
    event.preventDefault()
    if (!form.appliance || !form.serviceType || !form.time) {
      showToast('Please select appliance, service type, and visit time.')
      return
    }

    const message = `Hello ProfessorFix, I need repair service.%0AName: ${form.name}%0APhone: ${form.phone}%0AAddress: ${form.address}%0AAppliance: ${form.appliance}%0AService: ${form.serviceType}%0ADate: ${form.date}%0ATime: ${form.time}%0AIssue: ${form.message}`
    showToast('Booking request prepared. WhatsApp is opening.')
    window.open(`https://wa.me/919119996903?text=${message}`, '_blank')
  }

  return (
    <form className="booking-form reveal" onSubmit={submit}>
      <h3>{compact ? 'Book a Technician' : 'Confirm Booking'}</h3>
      <div className="form-grid">
        <input name="name" onChange={update} placeholder="Full Name *" required />
        <input name="phone" onChange={update} placeholder="Phone Number *" required type="tel" />
      </div>
      <input name="address" onChange={update} placeholder="Address *" required />
      <div className="form-grid">
        <CustomSelect
          name="appliance"
          options={applianceOptions}
          placeholder="Select appliance"
          value={form.appliance}
          onChange={updateSelect}
        />
        <CustomSelect
          name="serviceType"
          options={serviceTypeOptions}
          placeholder="Service type"
          value={form.serviceType}
          onChange={updateSelect}
        />
      </div>
      <div className="form-grid">
        <input name="date" onChange={update} type="date" required />
        <CustomSelect
          name="time"
          options={timeSlotOptions}
          placeholder="Choose slot"
          value={form.time}
          onChange={updateSelect}
        />
      </div>
      <textarea name="message" onChange={update} placeholder="Problem description"></textarea>
      <button className="btn btn-primary full" type="submit">
        🔧 Confirm Booking
      </button>
    </form>
  )
}

export function ContactMiniForm({ showToast }) {
  const [service, setService] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (!service) {
      showToast('Please select a service.')
      return
    }

    showToast('Thanks. ProfessorFix will contact you shortly.')
    setService('')
    event.currentTarget.reset()
  }

  return (
    <form className="contact-form reveal" onSubmit={submit}>
      <h3>Book a Service</h3>
      <input placeholder="Name" required />
      <input placeholder="Phone number" required type="tel" />
      <CustomSelect
        name="service"
        options={contactServiceOptions}
        placeholder="Service selection"
        value={service}
        onChange={(_, value) => setService(value)}
      />
      <textarea placeholder="Message"></textarea>
      <button className="btn btn-primary full" type="submit">
        Book Now
      </button>
    </form>
  )
}
