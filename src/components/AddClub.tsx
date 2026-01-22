import { useRef, type FormEvent } from "react";

type AddClubProps = {
  onAddClub: (club: string, dumb: string) => void;
};

const AddClub = ({ onAddClub }: AddClubProps) => {
  const club = useRef<HTMLInputElement>(null);
  const dumb = useRef<HTMLInputElement>(null);

  const handleClub = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const enteredClub = club.current!.value;
    const entereddumb = dumb.current!.value;

    event.currentTarget.reset();

    onAddClub(enteredClub, entereddumb);
  };

  return (
    <form onSubmit={handleClub}>
      <p>
        <label htmlFor="club">Write your stupid club</label>
        <input id="club" type="text" ref={club} />
      </p>
      <p>
        <label htmlFor="dumb">Short dumb description</label>
        <input id="dumb" type="text" ref={dumb} />
      </p>
      <p>
        <button>Add Club</button>
      </p>
    </form>
  );
};

export default AddClub;
