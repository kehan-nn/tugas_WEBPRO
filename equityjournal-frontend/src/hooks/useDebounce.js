import { useEffect, useState } from 'react'

// Menunda pembaruan nilai sampai pengguna berhenti mengetik selama `jeda` ms.
export function useDebounce(nilai, jeda = 300) {
  const [nilaiTunda, setNilaiTunda] = useState(nilai)

  useEffect(() => {
    const timer = setTimeout(() => setNilaiTunda(nilai), jeda)
    return () => clearTimeout(timer)
  }, [nilai, jeda])

  return nilaiTunda
}