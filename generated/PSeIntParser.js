// Generated from c:/Users/santi/Desktop/pseint-antlr - ultima version - copia vieja/PSeInt.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import PSeIntListener from './PSeIntListener.js';
import PSeIntVisitor from './PSeIntVisitor.js';

const serializedATN = [4,1,8,34,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
1,0,1,0,1,0,1,0,4,0,15,8,0,11,0,12,0,16,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,2,1,2,1,3,1,3,1,4,1,4,1,4,0,0,5,0,2,4,6,8,0,0,29,0,10,1,0,0,0,2,20,
1,0,0,0,4,27,1,0,0,0,6,29,1,0,0,0,8,31,1,0,0,0,10,11,5,1,0,0,11,12,5,6,0,
0,12,14,5,2,0,0,13,15,3,2,1,0,14,13,1,0,0,0,15,16,1,0,0,0,16,14,1,0,0,0,
16,17,1,0,0,0,17,18,1,0,0,0,18,19,5,3,0,0,19,1,1,0,0,0,20,21,3,4,2,0,21,
22,5,4,0,0,22,23,3,6,3,0,23,24,5,4,0,0,24,25,3,8,4,0,25,26,5,5,0,0,26,3,
1,0,0,0,27,28,5,6,0,0,28,5,1,0,0,0,29,30,5,7,0,0,30,7,1,0,0,0,31,32,5,7,
0,0,32,9,1,0,0,0,1,16];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class PSeIntParser extends antlr4.Parser {

    static grammarFileName = "PSeInt.g4";
    static literalNames = [ null, "'pedido'", "'{'", "'}'", "':'", "';'" ];
    static symbolicNames = [ null, null, null, null, null, null, "ID", "NUMERO", 
                             "WS" ];
    static ruleNames = [ "pedido", "item", "producto", "cantidad", "precio" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = PSeIntParser.ruleNames;
        this.literalNames = PSeIntParser.literalNames;
        this.symbolicNames = PSeIntParser.symbolicNames;
    }



	pedido() {
	    let localctx = new PedidoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, PSeIntParser.RULE_pedido);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 10;
	        this.match(PSeIntParser.T__0);
	        this.state = 11;
	        this.match(PSeIntParser.ID);
	        this.state = 12;
	        this.match(PSeIntParser.T__1);
	        this.state = 14; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 13;
	            this.item();
	            this.state = 16; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===6);
	        this.state = 18;
	        this.match(PSeIntParser.T__2);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	item() {
	    let localctx = new ItemContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, PSeIntParser.RULE_item);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 20;
	        this.producto();
	        this.state = 21;
	        this.match(PSeIntParser.T__3);
	        this.state = 22;
	        this.cantidad();
	        this.state = 23;
	        this.match(PSeIntParser.T__3);
	        this.state = 24;
	        this.precio();
	        this.state = 25;
	        this.match(PSeIntParser.T__4);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	producto() {
	    let localctx = new ProductoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, PSeIntParser.RULE_producto);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 27;
	        this.match(PSeIntParser.ID);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	cantidad() {
	    let localctx = new CantidadContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, PSeIntParser.RULE_cantidad);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 29;
	        this.match(PSeIntParser.NUMERO);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	precio() {
	    let localctx = new PrecioContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, PSeIntParser.RULE_precio);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 31;
	        this.match(PSeIntParser.NUMERO);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

PSeIntParser.EOF = antlr4.Token.EOF;
PSeIntParser.T__0 = 1;
PSeIntParser.T__1 = 2;
PSeIntParser.T__2 = 3;
PSeIntParser.T__3 = 4;
PSeIntParser.T__4 = 5;
PSeIntParser.ID = 6;
PSeIntParser.NUMERO = 7;
PSeIntParser.WS = 8;

PSeIntParser.RULE_pedido = 0;
PSeIntParser.RULE_item = 1;
PSeIntParser.RULE_producto = 2;
PSeIntParser.RULE_cantidad = 3;
PSeIntParser.RULE_precio = 4;

class PedidoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_pedido;
    }

	ID() {
	    return this.getToken(PSeIntParser.ID, 0);
	};

	item = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ItemContext);
	    } else {
	        return this.getTypedRuleContext(ItemContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterPedido(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitPedido(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitPedido(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ItemContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_item;
    }

	producto() {
	    return this.getTypedRuleContext(ProductoContext,0);
	};

	cantidad() {
	    return this.getTypedRuleContext(CantidadContext,0);
	};

	precio() {
	    return this.getTypedRuleContext(PrecioContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterItem(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitItem(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitItem(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ProductoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_producto;
    }

	ID() {
	    return this.getToken(PSeIntParser.ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterProducto(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitProducto(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitProducto(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CantidadContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_cantidad;
    }

	NUMERO() {
	    return this.getToken(PSeIntParser.NUMERO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterCantidad(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitCantidad(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitCantidad(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class PrecioContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = PSeIntParser.RULE_precio;
    }

	NUMERO() {
	    return this.getToken(PSeIntParser.NUMERO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.enterPrecio(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof PSeIntListener ) {
	        listener.exitPrecio(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof PSeIntVisitor ) {
	        return visitor.visitPrecio(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




PSeIntParser.PedidoContext = PedidoContext; 
PSeIntParser.ItemContext = ItemContext; 
PSeIntParser.ProductoContext = ProductoContext; 
PSeIntParser.CantidadContext = CantidadContext; 
PSeIntParser.PrecioContext = PrecioContext; 
