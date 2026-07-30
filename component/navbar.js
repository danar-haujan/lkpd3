import { Component } from "./component.js";

export class Navbar extends Component {
  render() {
    const { namaSekolah = "YADIKA" } = this.props;

    return `
        <nav>
            <h2>${namaSekolah}</h2>
            <a href="#/home">Home</a>
            <a href="#/about">About</a>
            <a href="#/kontak">Kontak</a>
            <a href="#/ekskul">Ekskul</a>
        </nav>
        `;
  }
}
