export class Component{
    constructor(props= {}){
        // props adalah data yang dikirim dari luar component
        this.props=props;
    }
    render(){
        throw new Error('render() class belum di buat')
    }
}