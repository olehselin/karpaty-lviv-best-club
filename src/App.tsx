import Header from "./components/Header";
import imageKarpaty from "./assets/karpaty.jpg";
import { useState } from "react";
import ClubList from "./components/ClubList";
import AddClub from "./components/AddClub";

export type Clubs = {
  title: string;
  description: string;
  id: number;
};

function App() {
  const [clubs, setClubs] = useState<Clubs[]>([]);

  const handleDeleteClub = (id: number) => {
    setClubs((prevClubs) => prevClubs.filter((club) => club.id !== id));
  };

  const handleClubs = (club: string, dumb: string) => {
    setClubs((prevClubs) => {
      const newClub: Clubs = {
        id: Math.random(),
        description: dumb,
        title: club,
      };
      return [...prevClubs, newClub];
    });
  };

  return (
    <main>
      <Header image={{ src: imageKarpaty, alt: "best club" }}>
        <h1>FC Karpaty Lviv (Not Lvov)</h1>
      </Header>
      <AddClub onAddClub={handleClubs} />

      <ClubList clubs={clubs} onDeleteClub={handleDeleteClub} />
    </main>
  );
}

export default App;
