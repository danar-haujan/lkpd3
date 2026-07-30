import { Component } from "./component.js";
import { Navbar } from "./navbar.js";
import { Footer } from "./footer.js";

export class Page extends Component {
  render() {
    const navbar = new Navbar({ namaSekolah: "YADIKA", activePage: this.props.activePage }).render();
    const footer = new Footer().render();
    return `${navbar}${this.renderContent()}${footer}`;
  }
}
