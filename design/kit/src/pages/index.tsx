import { boardIndex } from "@/content/pages/index"

/** The board index (not a site page): links to every assembled board and its Mobbin reference. */
export default function Index() {
  return (
    <main className="container py-14">
      <h1 className="text-4xl font-semibold">{boardIndex.title}</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{boardIndex.lead}</p>
      <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {boardIndex.boards.map((b) => (
          <li key={b.href}>
            <a href={b.href} className="flex min-h-16 flex-col justify-center rounded-2xl border px-5 py-3 hover:bg-muted">
              <span className="text-base font-semibold">{b.name}</span>
              <span className="text-sm text-muted-foreground" dir="ltr">
                {b.ref}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
