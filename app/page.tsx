export default function MockingbirdPage() {
  return (
    <main className="min-h-screen bg-amber-50 text-stone-800 py-12 px-6 sm:px-12">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <header className="border-b border-amber-200 pb-6">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight">
            To Kill a Mockingbird
          </h1>
          <p className="mt-2 text-lg italic text-amber-800 font-serif">
            By Harper Lee — Published in 1960
          </p>
        </header>

        {/* Famous Quote */}
        <blockquote className="bg-amber-100/60 border-l-4 border-amber-600 p-4 rounded-r-md text-stone-700 italic font-serif">
          &ldquo;You never really understand a person until you consider things from his point of view... until you climb into his skin and walk around in it.&rdquo;
        </blockquote>

        {/* Synopsis Section */}
        <section className="space-y-4 leading-relaxed">
          <h2 className="text-2xl font-serif font-semibold text-stone-900">
            Overview
          </h2>
          <p>
            Set in the fictional town of Maycomb, Alabama, during the Great Depression, 
            the story is told through the eyes of young Jean Louise &ldquo;Scout&rdquo; Finch. 
            Her father, Atticus Finch, is a lawyer appointed to defend Tom Robinson, a Black man 
            falsely accused of a serious crime.
          </p>
          <p>
            Despite its heavy themes of racial injustice and the destruction of innocence, the novel 
            is celebrated for its warmth, humor, and memorable exploration of empathy and human integrity.
          </p>
        </section>

        {/* Core Themes */}
        <section className="space-y-4">
          <h2 className="text-2xl font-serif font-semibold text-stone-900">
            Key Themes
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <li className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
              <h3 className="font-bold text-stone-900 mb-1">Empathy</h3>
              <p className="text-sm text-stone-600">Learning to walk in other people's shoes before judging them.</p>
            </li>
            <li className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
              <h3 className="font-bold text-stone-900 mb-1">Innocence</h3>
              <p className="text-sm text-stone-600">The metaphorical mockingbird that does no harm, only sings.</p>
            </li>
            <li className="bg-white p-4 rounded-lg shadow-sm border border-stone-200">
              <h3 className="font-bold text-stone-900 mb-1">Justice</h3>
              <p className="text-sm text-stone-600">Standing up for moral rightness even when defeat is inevitable.</p>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}