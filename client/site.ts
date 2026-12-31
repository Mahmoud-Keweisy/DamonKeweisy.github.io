import { startFilm } from './film';
import { openMenuLinks, preparePrint } from './page';
import { lightWall } from './wall';
import { startViewer } from './viewer';

openMenuLinks();
preparePrint();
lightWall();
startViewer();
startFilm();
