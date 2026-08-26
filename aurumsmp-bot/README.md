# Bot de AurumSMP

Bot de Discord con **sistema de tickets** (Postulaciones, Apelación, Reportes, Soporte,
Creador de Contenido, Donaciones) y **mensaje de bienvenida** personalizado.

## 1. Requisitos

- [Node.js](https://nodejs.org) versión 18 o superior instalado.
- Una aplicación de bot creada en el [Discord Developer Portal](https://discord.com/developers/applications).

## 2. Crear el bot en Discord

1. Entra a https://discord.com/developers/applications y crea una nueva aplicación.
2. Ve a la pestaña **Bot** → **Reset Token** → copia el token (lo necesitarás en el paso 4).
3. En la misma pestaña, activa el intent **SERVER MEMBERS INTENT** (necesario para las bienvenidas).
4. Ve a **OAuth2 → URL Generator**, marca `bot` y `applications.commands`, y en permisos marca:
   - Manage Channels
   - Manage Roles (solo si quieres que el bot pueda dar roles en el futuro)
   - View Channels
   - Send Messages
   - Embed Links
   - Attach Files
   - Read Message History
5. Copia el link generado y ábrelo para invitar el bot a tu servidor.

## 3. Instalar el proyecto

```bash
npm install
```

## 4. Configurar el archivo .env

Copia `.env.example` a `.env`:

```bash
cp .env.example .env
```

Y completa cada valor. Para obtener los IDs, activa el **Modo Desarrollador** en Discord
(Ajustes de usuario → Avanzado → Modo desarrollador) y luego clic derecho sobre cada
canal/rol/servidor → **Copiar ID**.

| Variable | Qué poner |
|---|---|
| `TOKEN` | El token del bot (paso 2) |
| `CLIENT_ID` | El "Application ID" de tu bot |
| `GUILD_ID` | El ID de tu servidor |
| `TICKET_CATEGORY_ID` | ID de la categoría donde se crearán los canales de tickets |
| `STAFF_ROLE_IDS` | IDs de los roles Owner, Staff y Helper, separados por comas |
| `LOG_CHANNEL_ID` | Canal donde se registrará el cierre de cada ticket |
| `WELCOME_CHANNEL_ID` | Canal donde se enviarán las bienvenidas |
| `RULES_CHANNEL_ID` | Canal de reglas que se mencionará en la bienvenida |

## 5. Registrar los comandos slash

```bash
npm run deploy
```

## 6. Iniciar el bot

```bash
npm start
```

Si todo está bien configurado verás en consola: `✅ Bot conectado como TuBot#1234`.

## 7. Publicar el panel de tickets

Dentro de Discord, en el canal donde quieras el panel, usa el comando:

```
/panel-tickets
```

(Solo lo pueden usar miembros con permiso "Gestionar Servidor").
Esto publicará el embed con el menú desplegable de las 6 categorías.

## Cómo funciona

### 🎫 Tickets
- Un usuario elige una categoría en el menú desplegable.
- El bot crea un canal privado solo visible para: el usuario, y los roles listados en `STAFF_ROLE_IDS`.
- Si el usuario ya tiene un ticket abierto de esa misma categoría, el bot se lo avisa y **no** crea uno nuevo (podrá abrir uno cuando el anterior se cierre).
- Dentro del canal hay un botón **Cerrar Ticket** que pide confirmación antes de eliminar el canal, y deja un registro en `LOG_CHANNEL_ID`.

### 👋 Bienvenida
- Cuando alguien entra al servidor, el bot envía un embed con:
  - Mención del usuario.
  - Texto de bienvenida a **AurumSMP**.
  - Mención al canal de reglas (`RULES_CHANNEL_ID`).
  - Número de miembro (`Eres el miembro número X`).
  - Imagen de fondo (`assets/welcome-background.png` — puedes reemplazar este archivo por cualquier otra imagen del mismo nombre).
  - Color de borde amarillo oscuro (`#B8860B`, configurable en `config.js`).

## Personalización rápida

- **Categorías de tickets**: edita el arreglo `ticketCategories` en `config.js`.
- **Color de los embeds**: cambia `embedColor` en `config.js`.
- **Nombre del servidor en la bienvenida**: cambia `serverName` en `config.js`.
- **Imagen de fondo de bienvenida**: reemplaza `assets/welcome-background.png` (mismo nombre de archivo).

## Notas importantes

- El bot necesita el permiso **Gestionar Canales** para crear y borrar los canales de tickets.
- El rol del bot debe estar **por encima** de los roles de staff en la jerarquía del servidor si en el futuro agregas gestión de roles.
- Los tickets abiertos se guardan en `data/tickets.json`. No borres ese archivo manualmente mientras el bot esté corriendo con tickets abiertos.
