import { RoomExplorer } from "@/components/site/RoomExplorer";

export function HomeRooms() {
  return (
    <section className="home-rooms" id="five-rooms" aria-labelledby="home-rooms-title">
      <div className="page-width">
        <h2 id="home-rooms-title">Five rooms.</h2>
        <p className="home-rooms-intro">
          Each room has its own atmosphere and purpose. Pick the one that feels like yours.
        </p>
        <RoomExplorer />
      </div>
    </section>
  );
}
