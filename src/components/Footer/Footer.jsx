import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  return (
    <section className="border-t border-[color:var(--border)] bg-[var(--surface)] py-12">
            <div className="mx-auto max-w-7xl px-4">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-3">
                            <Logo width="90px" />
                            <span className="text-lg font-semibold">MegaBlog</span>
                        </div>
                        <p className="text-sm text-[var(--muted)]">
                            Thoughtful posts, one scroll at a time.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">About</Link></li>
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">Careers</Link></li>
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">Press</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">Help Center</Link></li>
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">Guidelines</Link></li>
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">Terms</Link></li>
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">Privacy</Link></li>
                            <li><Link className="text-[var(--text)] hover:text-[var(--accent)]" to="/">Licenses</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-[color:var(--border)] pt-6 text-xs text-[var(--muted)]">
                    &copy; 2026 MegaBlog. All rights reserved.
                </div>
            </div>
        </section>
  )
}

export default Footer