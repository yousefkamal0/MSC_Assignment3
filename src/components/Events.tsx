import Card from "./Card";

export default function Events() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10">Upcoming Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <Card
          title="Monthly Meetup"
          description="We discuss this month's book over coffee. All members welcome!"
          date="April 5, 2025"
        />
        <Card
          title="Author Talk"
          description="A special session with a local author sharing their writing journey."
          date="April 19, 2025"
        />
        <Card
          title="Book Swap"
          description="Bring a book, take a book. A fun way to discover new reads."
          date="May 3, 2025"
        />
      </div>
    </section>
  );
}
