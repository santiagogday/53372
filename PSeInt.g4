grammar PSeInt;

// Parser
pedido   : 'pedido' ID '{' item+ '}' ;
item     : producto ':' cantidad ':' precio ';' ;
producto : ID ;
cantidad : NUMERO ;
precio   : NUMERO ;

// Lexer
ID       : [a-zA-Z]+ ;
NUMERO   : [0-9]+ ;
WS       : [ \t\r\n]+ -> skip ;