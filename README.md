# creadordephonk

Página para sacar ideas y hacer phonk con tu voz: https://ezex3264.github.io/creadordephonk/

- `index.html`: la página publicada, preparada para andar también en iPhone con iOS viejo. No se edita a mano.
- `fuente/garganta-phonk.html`: el código para editar.
- `fuente/construir.js`: arma `index.html` desde la fuente (`cd fuente && npm install && npm run build`).

- `fuente/remakes.py`: mide qué remakes (slowed, super slowed, sped up) juntan más reproducciones.

## Qué hace

- **Tirar palabras:** graba, corta la voz, prueba 60 beats y arma el phonk con el que mejor queda.
- **Fábrica:** inventa beats con la velocidad de los virales y con lo que aprende de los remakes que se le suben. De cada remake guarda solo números (velocidad, golpes, entrada del bajo, largo), no el audio ni la melodía.
- **Puntaje:** el ritmo, el largo y el parecido a los remakes salen de mediciones. La melodía, la batería y la voz se puntúan con reglas de producción. No predice visitas.
- **Tres temas en portugués:** letra propia, cómo se pronuncia y su beat, pensados para voz ronca y grave. Están en la lista `TRES` de la fuente. Se graban frase por frase y cada tema usa solo sus tomas.
- **Versos:** recomienda versos propios por tema, busca rimas y puntúa rima, sílabas y gancho.
- **Preparar para subir:** arma un ZIP con la versión normal, la slowed, la ultra slowed, la tapa y los textos.

Los virales están en la lista `TOP` de la fuente, con reproducciones de Kworb y YouTube de diciembre de 2026. Para actualizarlos, cambiar los números y la fecha que figura debajo de la lista.

Las grabaciones quedan en el navegador de cada persona, no se suben a ningún lado.

El MP3 se arma con [lamejs](https://github.com/zhuker/lamejs) (LGPL).
