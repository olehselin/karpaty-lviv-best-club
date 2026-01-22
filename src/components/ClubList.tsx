import CourseGoal from "./CourseGoal";
import { type Clubs as CClub } from "../App";
import InfoBox from "./InfoBox";
import { type ReactNode } from "react";

type ClubListProps = {
  clubs: CClub[];
  onDeleteClub: (id: number) => void;
};

const ClubList = ({ clubs, onDeleteClub }: ClubListProps) => {
  if (clubs.length === 0) {
    return <InfoBox mode="hint" >No Better Club Than "Karpaty" Lviv</InfoBox>;
  }

  let warningBox: ReactNode;

  if (clubs.length >= 4) {
    warningBox = <InfoBox mode="warning" severity="high">Stop Shaming Others!</InfoBox>;
  }

  return (
    <>
      {warningBox}
      <ul>
        {clubs.map((club) => (
          <li key={club.id}>
            <CourseGoal
              title={club.title}
              onDelete={() => onDeleteClub(club.id)}
            >
              <p>{club.description}</p>
            </CourseGoal>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ClubList;
