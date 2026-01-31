class OldDVDPlayer {
  playDVD(movieTitle: string) {
    console.log(`Playing DVD: "${movieTitle}"`);
  }

  stopDVD() {
    console.log("DVD stopped");
  }

  ejectDVD() {
    console.log("DVD ejected");
  }
}

class ModernMediaPlayer {
  play(movieName: string) {
    console.log(`Playing Modern Player: "${movieName}"`);
  }
  pause() {
    console.log("Movie paused");
  }
  getTime() {
    console.log(`Movie time: 2 hours`);
  }
}

class DVDPlayerAdapter implements ModernMediaPlayer {
  dvdPlayer: OldDVDPlayer;
  constructor(dvdPlayer: OldDVDPlayer) {
    this.dvdPlayer = dvdPlayer;
  }
  play(movieName: string) {
    this.dvdPlayer.playDVD(movieName);
  }
  pause() {
    this.dvdPlayer.stopDVD();
  }
  getTime() {
    console.log("Time unavailable");
  }
}

function playMovie(player: ModernMediaPlayer, movie: string) {
  player.play(movie);
  player.pause();
  player.getTime();
}

const dvdPlayer = new OldDVDPlayer();
const dvdAdapter = new DVDPlayerAdapter(dvdPlayer);
playMovie(dvdAdapter, "Game of Thrones");
