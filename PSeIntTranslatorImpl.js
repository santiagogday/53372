import PSeIntVisitor from './PSeIntVisitor.js'; 

class PedidosTranslatorImpl extends PSeIntVisitor {
    constructor() {
        super();
        this.totalGeneral = 0;
    }

    visitPedido(ctx) {
    const idPedido = ctx.ID().getText();
    const items = ctx.item().map(i => this.visit(i));

    // 1. String de la constante
    const codigoConstante = `const pedido_${idPedido} = ${JSON.stringify(items, null, 2)};`;

    // 2. String del console.log
    const codigoConsole = `console.log("El monto total del pedido '${idPedido}' es: $${this.totalGeneral}");`;

    return `${codigoConstante}\n\n${codigoConsole}`;
    }

    visitItem(ctx) {
        const producto = ctx.producto().getText();
        const cantidad = parseInt(ctx.cantidad().getText());
        const precio = parseFloat(ctx.precio().getText());
        const subtotal = cantidad * precio;

        this.totalGeneral += subtotal;

        console.log(`Item: ${producto} | Cantidad: ${cantidad} | Precio: ${precio} | Subtotal: ${subtotal}`);

        return {
            producto,
            cantidad,
            precio,
            subtotal
        };
    }
}

export default PedidosTranslatorImpl;