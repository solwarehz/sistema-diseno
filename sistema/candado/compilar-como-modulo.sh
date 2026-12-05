#!/bin/sh
# EL PAQUETE, COMPILADO COMO LO COMPILA UN MÓDULO
#
#   docker-compose exec -T ds sh -c 'cd /trabajo && sh sistema/candado/compilar-como-modulo.sh'
#
# El paquete entrega TypeScript SIN COMPILAR (`componentes/src`). Cada módulo
# —tesorería, admisión, asistencia— lo comprueba con SU tsconfig, no con el
# nuestro, y `skipLibCheck` no lo salva: solo salta los `.d.ts`. Nuestro tsconfig
# es el más cómodo posible (DOM.Iterable y los tipos de Node por vitest), así que
# compilar aquí no decía nada de lo que pasa allí.
#
# Nació en la v1.154.1. La v1.154.0, instalada desde su etiqueta, no compilaba
# con la configuración de la plantilla oficial de Vite para React: 20 errores con
# TypeScript 5 (process sin @types/node, `[...NodeList]` sin DOM.Iterable y dos
# variables sin usar con noUnusedLocals) y 17 con TypeScript 7.
#
# La configuración es la de `create-vite/template-react-ts/tsconfig.app.json`,
# con `types: []` en lugar de `["vite/client"]`: lo que importa de ahí es que NO
# trae Node. Si la plantilla cambia, se actualiza aquí.
#
# Dos afirmaciones, las dos necesarias:
#   1 · un archivo con los tres defectos NO compila (el candado bloquea)
#   2 · `componentes/src` compila limpio con TypeScript 5 y con TypeScript 7
set -e

TS7="typescript@7.0.2"
RAIZ=$(pwd)
if [ ! -d "$RAIZ/componentes/node_modules/typescript" ]; then
  echo "      ✗ no hay node_modules: corre esto DENTRO del contenedor, desde /trabajo"
  exit 1
fi

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

configurar() { # $1 = patrón de archivos a compilar
  cat > "$TMP/tsconfig.json" <<EOF
{
  "compilerOptions": {
    "target": "es2023", "lib": ["ES2023", "DOM"], "module": "esnext", "types": [],
    "allowArbitraryExtensions": true, "skipLibCheck": true,
    "moduleResolution": "bundler", "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true, "moduleDetection": "force", "noEmit": true,
    "jsx": "react-jsx", "strict": true,
    "noUnusedLocals": true, "noUnusedParameters": true,
    "erasableSyntaxOnly": true, "noFallthroughCasesInSwitch": true
  },
  "include": ["$1"]
}
EOF
}

# tsc de cada versión, desde componentes/ (ahí está su node_modules).
ts5() { (cd "$RAIZ/componentes" && npx --no-install tsc -p "$TMP/tsconfig.json" 2>&1); }
ts7() { (cd "$RAIZ/componentes" && npx -y -p "$TS7" tsc -p "$TMP/tsconfig.json" 2>&1); }

echo ""
echo "  1 · un archivo con los tres defectos tiene que NO compilar"
cat > "$TMP/defectos.ts" <<'EOF'
export const modo = process.env.NODE_ENV;
export const hijos = [...document.body.childNodes];
export function f() { const sinUsar = 1; }
EOF
configurar "$TMP/defectos.ts"
S5=$(ts5) || true
for e in TS2591 TS2488 TS6133; do
  if ! printf '%s' "$S5" | grep -q "error $e"; then
    echo "      ✗ TypeScript 5 no dio $e: la configuración ya no es la de un módulo"
    printf '%s\n' "$S5" | head -5
    exit 1
  fi
done
S7=$(ts7) || true
for e in TS2591 TS6133; do
  if ! printf '%s' "$S7" | grep -q "error $e"; then
    echo "      ✗ TypeScript 7 no dio $e (¿se descargó $TS7?)"
    printf '%s\n' "$S7" | head -5
    exit 1
  fi
done
echo "      ✓ bloquea con TypeScript 5 y 7"

echo "  2 · componentes/src, compilado como un módulo"
configurar "$RAIZ/componentes/src/**/*"
FALLO=0
for v in 5 7; do
  if [ $v = 5 ]; then S=$(ts5) && R=0 || R=$?; else S=$(ts7) && R=0 || R=$?; fi
  if [ $R -ne 0 ] || printf '%s' "$S" | grep -q "error TS"; then
    echo "      ✗ TypeScript $v:"
    printf '%s\n' "$S" | grep "error TS" | sed "s#$RAIZ/##" | head -20
    FALLO=1
  else
    echo "      ✓ TypeScript $v"
  fi
done
exit $FALLO
