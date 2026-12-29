const paths = {
  document: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8.5 14.5l2.5 2.5 5-5',
  sample: 'M9 3h6 M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3 M8 14h8',
  valid: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M7.5 12l3 3 6-6',
  invalid: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9l6 6 M15 9l-6 6',
  review: 'M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3z M12 10v4 M12 17h.01',
  duplicate: 'M8 8h12v13H8z M15 5V3H3v13h2',
  lock: 'M6 10h12q2 0 2 2v8q0 2-2 2H6q-2 0-2-2v-8q0-2 2-2z M7 10V7a5 5 0 0 1 10 0v3 M12 15v2',
  company: 'M3 21h18 M5 21V4q0-1 1-1h9q1 0 1 1v17 M16 9h4v12 M9 7h.2 M12 7h.2 M9 11h.2 M12 11h.2 M9 21v-5h3v5',
  partners: 'M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M16 3.3a4 4 0 0 1 0 7.4 M17 15a5 5 0 0 1 5 5v1',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}
