import { useState, useEffect } from "react";

import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import TournamentRow from "./TournamentRow";
import { Tournament } from "@/lib/types";
import { createPortal } from "react-dom";

type TournamentListProps = {
  tournaments: Tournament[];
};

const TournamentList = ({ tournaments }: TournamentListProps) => {
  const [modalUrl, setModalUrl] = useState<string | null>(null);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (modalUrl) {
      // Next tick, set visible to true to trigger fade-in
      const timeout = setTimeout(() => setIsVisible(true), 10);
      return () => clearTimeout(timeout);
    } else {
      setIsVisible(false);
    }
  }, [modalUrl]);

  if (tournaments.length === 0) {
    return <p className="text-center text-muted-foreground py-8">No tournaments found matching your criteria.</p>;
  }

  const openModal = (url: string) => {
    setModalUrl(url);
    setIsFadingOut(false);
  };

  const closeModal = () => {
    setIsFadingOut(true);
    setIsVisible(false);
    setTimeout(() => {
      setModalUrl(null);
      setIsFadingOut(false);
    }, 300); // match the transition duration
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tournament</TableHead>
            <TableHead>Buy-in</TableHead>
            <TableHead>Prize Pool</TableHead>
            <TableHead>Starts In</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Players</TableHead>
            <TableHead>Detail</TableHead>
            <TableHead>Attend</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tournaments.map((tournament) => (
            <TournamentRow
              key={tournament.id}
              tournament={tournament}
              onBannerClick={openModal}
            />
          ))}
        </TableBody>
      </Table>
      {modalUrl && createPortal(
        <div
          className={`fixed inset-0 z-[9999] bg-black bg-opacity-75 flex items-center justify-center transition-opacity duration-300 ${
            isVisible && !isFadingOut ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={modalUrl} alt="Banner Full" className="max-w-3xl max-h-[90%] rounded shadow-lg transition-transform duration-300" />
          <button
            onClick={isFadingOut ? undefined : closeModal}
            className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-gray-300 transition-colors"
            disabled={isFadingOut}
          >
            &times;
          </button>
        </div>,
        document.body
      )}
    </>
  );
};

export default TournamentList;
