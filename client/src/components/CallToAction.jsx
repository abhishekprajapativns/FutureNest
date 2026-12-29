function CallToAction() {
  // Scroll back to the top of the page smoothly
  function goToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-12">
        <div className="rounded-3xl bg-linear-to-r from-blue-600 to-teal-500 px-6 py-14 text-center text-white">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Your future starts with one step
          </h2>
          <p className="mt-3 text-blue-50">
            Take the free career assessment and find careers that fit you.
          </p>

          <button
            onClick={goToTop}
            className="mt-6 rounded-xl bg-white px-7 py-3 font-bold text-blue-700"
          >
            Take the Free Assessment
          </button>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
