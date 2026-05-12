import fs from 'fs';
import antlr4 from 'antlr4';
import PSeIntLexer from './PSeIntLexer.js';
import PSeIntParser from './PSeIntParser.js';
import PSeIntVisitorImpl from './PSeIntVisitorImpl.js';
import PSeIntTranslatorImpl from './PSeIntTranslatorImpl.js';
 
// 1. Leer el archivo de entrada
const input = fs.readFileSync('input_invalido_2.txt', 'utf8');
 
// 2. Crear el Lexer
const chars = new antlr4.InputStream(input);
const lexer = new PSeIntLexer(chars);
lexer.removeErrorListeners(); 
const tokens = new antlr4.CommonTokenStream(lexer);
tokens.fill();

// 3. Crear el Parser
const parser = new PSeIntParser(tokens);

// Tabla de Lexemas
console.log('--- TABLA DE LEXEMAS ---');

tokens.tokens.forEach(t => {
    let nombreToken = PSeIntLexer.symbolicNames[t.type];
    
    if (t.type === -1) {
        nombreToken = "EOF";
    } else if (!nombreToken) {
        nombreToken = PSeIntLexer.literalNames[t.type] || "UNKNOWN";
    }

    console.log(`Token: ${nombreToken.padEnd(10)} | Lexema: ${t.text.replace(/\n/g, "\\n")}`);
});

// ============ ERRORES ============
const erroresLexicos = [];
const erroresSintacticos = [];
 
// Listener para errores del LEXER 
lexer.removeErrorListeners();
lexer.addErrorListener({
    syntaxError: (recognizer, offendingSymbol, line, column, msg) => {
        const errorMsg = `Error Léxico en línea ${line}:${column} - ${msg}`;
        erroresLexicos.push({ linea: line, columna: column, mensaje: msg });
        console.error(errorMsg); 
    }
});
 
// Listener para errores del PARSER 
parser.removeErrorListeners();
parser.addErrorListener({
    syntaxError: (recognizer, offendingSymbol, line, column, msg) => {
        const errorMsg = `Error Sintáctico en línea ${line}:${column} - ${msg}`;
        erroresSintacticos.push({ linea: line, columna: column, mensaje: msg });
        console.error(errorMsg); 
    },
    reportAmbiguity: () => {},
    reportAttemptingFullContext: () => {},
    reportContextSensitivity: () => {}
});

// ============ ÁRBOL ============
parser.buildParseTrees = true;
const tree = parser.pedido();
 
// ============ REPORTE DE RESULTADO ============
const totalErrores = erroresLexicos.length + erroresSintacticos.length;
 
console.log('═══════════════════════════════════════════════════');
console.log('  ANÁLISIS DEL CÓDIGO FUENTE');
console.log('═══════════════════════════════════════════════════');
 
if (totalErrores === 0) {
    console.log('✅ EL CÓDIGO ES CORRECTO');
    console.log('   No se encontraron errores léxicos ni sintácticos.');
    console.log('═══════════════════════════════════════════════════\n');
} else {
    console.log(`❌ EL CÓDIGO TIENE ${totalErrores} ERROR(ES)`);
    console.log(`   Léxicos:     ${erroresLexicos.length}`);
    console.log(`   Sintácticos: ${erroresSintacticos.length}`);
    console.log('═══════════════════════════════════════════════════\n');
 
    if (erroresLexicos.length > 0) {
        console.log('🔤 ERRORES LÉXICOS:');
        console.log('---------------------------------------------------');
        erroresLexicos.forEach((e, i) => {
            console.log(`   ${i + 1}. Línea ${e.linea}, columna ${e.columna}`);
            console.log(`      → ${e.mensaje}`);
        });
        console.log();
    }
 
    if (erroresSintacticos.length > 0) {
        console.log('📝 ERRORES SINTÁCTICOS:');
        console.log('---------------------------------------------------');
        erroresSintacticos.forEach((e, i) => {
            console.log(`   ${i + 1}. Línea ${e.linea}, columna ${e.columna}`);
            console.log(`      → ${e.mensaje}`);
        });
        console.log();
    }
 
    console.log('⛔ El programa no se traducirá a Javascript por tener errores.');
    process.exit(1);
}
 
// ============ SI NO HAY ERRORES, CONTINUAR ============

// 5. Árbol sintáctico
console.log('--- ÁRBOL DE ANÁLISIS SINTÁCTICO ---');
console.log(tree.toStringTree(parser.ruleNames, parser));
console.log();


// 6. Traduccion a Javascript
console.log('--- TRADUCCIÓN A JAVASCRIPT ---');
const miTraductor = new PSeIntTranslatorImpl(); 
const codigoGenerado = miTraductor.visit(tree); 

console.log("Salida en lenguaje JavaScript:");
console.log(codigoGenerado); 
console.log();

// 7. Ejecutando el codigo Javascript
console.log('--- EJECUTANDO DEL CÓDIGO JAVASCRIPT ---');

const nombrePedido = tree.ID().getText();

if (miTraductor.totalGeneral !== undefined) {
    console.log(`El monto total del pedido "${nombrePedido}" es: $${miTraductor.totalGeneral}`);
} else {
    console.log("Interpretación completada con éxito.");
}

console.log('--- Fin del programa ---');