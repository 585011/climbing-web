import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <article className="px-6 py-10 text-ink">
      <header className="mb-8 border-b border-ink/15 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-3">
          Klatrebok
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-ink-3">Last updated: December 6, 2026</p>
      </header>

      <div className="space-y-8 text-sm leading-relaxed text-ink-2">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">Overview</h2>
          <p>
            Klatrebok is a climbing logbook for iOS and the web. We collect only the
            information needed to run your logbook and optional session sharing. We do not
            track you across apps or websites, serve ads, or sell your personal data.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">Data we collect</h2>
          <p>
            When you create an account and use Klatrebok, we store the following data linked
            to your account solely to provide app functionality:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-ink">Account information:</strong> your display name,
              email address, and authentication identifier provided when you sign in through
              Auth0 (using Sign in with Apple, Google, or email and password).
            </li>
            <li>
              <strong className="text-ink">Climbing logbook and activity:</strong> routes
              and boulders you log (ticks), grades, send styles, ratings, personal notes,
              and session dates.
            </li>
            <li>
              <strong className="text-ink">Photos:</strong> optional photos you attach to
              your gym ticks (private to your account) and wall photos uploaded by
              administrators.
            </li>
            <li>
              <strong className="text-ink">Following and sharing:</strong> who you follow,
              who follows you, Kudos you give or receive, and your session-sharing
              preferences. Personal notes and tick photos are never shared with other users.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">
            Data kept only on your device
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-ink">Location (iOS):</strong> if you grant location
              access, your approximate location is used strictly on-device while using the
              app to sort nearby gyms and crags. Your location is never sent to our servers
              or stored remotely.
            </li>
            <li>
              <strong className="text-ink">Preferences and offline cache:</strong> settings
              such as language, grade system, gym grading schemes, and offline areas are
              stored locally on your device.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">Service providers</h2>
          <p>
            Klatrebok relies on trusted infrastructure providers to operate the service:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-ink">Auth0 (Okta):</strong> account authentication.
            </li>
            <li>
              <strong className="text-ink">Railway:</strong> hosting for the web app, API,
              and database.
            </li>
            <li>
              <strong className="text-ink">Cloudflare R2:</strong> object storage for
              uploaded photos.
            </li>
            <li>
              <strong className="text-ink">OpenFreeMap / Apple Maps:</strong> map tiles
              for browsing climbing areas.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">
            Account deletion and your rights
          </h2>
          <p>
            You can permanently delete your account at any time inside the app via{' '}
            <strong className="text-ink">Me → Delete account</strong>. Deleting your account
            permanently removes your profile, ticks, personal photos, sessions, follows, and
            Kudos from our servers.
          </p>
          <p>
            You may also contact us at any time to request access to, correction of, or
            deletion of your personal data.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">Contact</h2>
          <p>
            If you have questions about this policy or need support, email{' '}
            <a
              href="mailto:martinae0123@gmail.com"
              className="font-medium text-accent underline underline-offset-2"
            >
              martinae0123@gmail.com
            </a>
            .
          </p>
        </section>
      </div>

      <footer className="mt-10 border-t border-ink/15 pt-6 text-sm">
        <Link to="/" className="font-medium text-accent underline underline-offset-2">
          Back to Klatrebok
        </Link>
      </footer>
    </article>
  )
}
