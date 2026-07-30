import { HomePage } from "./page/home.js";
import { AboutPage } from "./page/about.js";
import { KontakPage } from "./page/contact.js";
import { EkskulPage } from "./page/eskul.js";

export const routes = {
  "/home": HomePage,
  "/about": AboutPage,
  "/kontak": KontakPage,
  "/ekskul": EkskulPage,
};
export function router() {
  //	Ambil	path	saat	ini	dari	hash	URL,	contoh:	"#/about"	->	"/about"
  let path = window.location.hash.replace("#", "");
  //	Kalau	kosong	(baru	buka	web),	default	arahkan	ke	"/home"
  if (path === "") {
    path = "/home";
  }
  //	Cari	class	Page	yang	cocok,	kalau	tidak	ketemu	tampilkan	halaman	"/home"
  const PageClass = routes[path] || HomePage;
  //	Buat	instance	dari	class	Page	tersebut,	lalu	render	ke	#app
  const page = new PageClass();
  document.getElementById("app").innerHTML = page.render();
}
