"use client"

import { useEffect, useState } from "react"

/**
 * True on touch devices. Used to skip hover-only and pointer-driven effects
 * rather than shipping them and letting them never fire.
 *
 * Starts false so the server and first client render agree.
 */
export function useIsCoarsePointer() {
  const [coarse, setCoarse] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(hover: none) or (pointer: coarse)")
    const update = () => setCoarse(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return coarse
}

/**
 * True once the viewport is at least `min` wide. Lets components disable
 * sticky choreography on small screens without duplicating breakpoints in JS.
 */
export function useMinWidth(min = 768) {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${min}px)`)
    const update = () => setMatches(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [min])

  return matches
}
