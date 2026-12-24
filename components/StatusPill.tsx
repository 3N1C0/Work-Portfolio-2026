type Status = 'Complete' | 'In Progress' | 'Research' | 'Upcoming'

const COLOR: Record<Status, string> = {
  Complete: '#AABA99',
  'In Progress': '#f3ecd8',
  Research: '#b4c8f0',
  Upcoming: '#8d8a80',
}

export default function StatusPill({ status }: { status: Status }) {
  return (
    <span className="status" style={{ color: COLOR[status], borderColor: COLOR[status] }}>
      <span aria-hidden="true" style={{ background: COLOR[status] }} />
      {status}
    </span>
  )
}
