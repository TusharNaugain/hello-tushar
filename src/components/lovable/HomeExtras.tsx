import { RoomExplorer } from "@/components/site/RoomExplorer";

export function HomeRooms() {
  return (
    <section className="home-rooms" aria-labelledby="home-rooms-title">
      <div className="page-width">
        <h2 id="home-rooms-title">Five rooms.</h2>
        <p className="home-rooms-intro">
          Each circle has its own atmosphere and purpose. Step into any of them.
        </p>
        <RoomExplorer />
      </div>
    </section>
  );
}
