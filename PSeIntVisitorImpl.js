import PSeIntVisitor from './PSeIntVisitor.js';
 
class PSeIntVisitorImpl extends PSeIntVisitor {
    constructor() {
        super();
        this.memoria = {}; // Tabla de variables
    }
    visitPrograma(ctx) {
    ctx.instruccion().forEach(inst => this.visit(inst));
    return null;
    }
 
    visitAsignacion(ctx) {
        const nombre = ctx.ID().getText();
        const valor = this.visit(ctx.expresion());
        this.memoria[nombre] = valor;
    }


    visitMientras(ctx) {
        
        while (this.visit(ctx.expresion())) {
            ctx.instruccion().forEach(inst => this.visit(inst));
        }
    }


    visitMulDiv(ctx) {
        const a = this.visit(ctx.expresion(0));
        const b = this.visit(ctx.expresion(1));
        return ctx.op.text === '*' ? a * b : a / b;
    }
 
    visitAddSub(ctx) {
        const a = this.visit(ctx.expresion(0));
        const b = this.visit(ctx.expresion(1));
        return ctx.op.text === '+' ? a + b : a - b;
    }
 
    visitComparacion(ctx) {
        const a = this.visit(ctx.expresion(0));
        const b = this.visit(ctx.expresion(1));
        switch (ctx.op.text) {
            case '<':  return a < b;
            case '>':  return a > b;
            case '<=': return a <= b;
            case '>=': return a >= b;
            case '=':  return a === b;
            case '<>': return a !== b;
        }
    }
 
    visitParentesis(ctx) {
        return this.visit(ctx.expresion());
    }
 
    visitNumero(ctx) {
        return Number(ctx.NUMERO().getText());
    }
 
    visitVariable(ctx) {
        const nombre = ctx.ID().getText();
        if (!(nombre in this.memoria)) {
            throw new Error(`Variable '${nombre}' no definida`);
        }
        return this.memoria[nombre];
    }
}


export default PSeIntVisitorImpl;