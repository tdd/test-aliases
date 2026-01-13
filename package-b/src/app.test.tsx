import '@testing-library/jest-dom/vitest'

import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { App } from './app'

describe('App', () => {
  it('should render loading text', () => {
    render(<App />)
    expect(screen.getByText('Loading…')).toBeInTheDocument()
  })
})
