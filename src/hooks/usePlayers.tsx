import { awayPlayers, homePlayers } from "@/data/players.mockup";

export const usePlayers = () => {

    const getHomePlayers = () => {
        return homePlayers;
    };

    const getAwayPlayers = () => {
        return awayPlayers;
    };

    return {
        getHomePlayers,
        getAwayPlayers
    };
}