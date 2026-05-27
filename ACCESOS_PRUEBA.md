# 🌳 Credenciales de Prueba - Arborea MVP

Todos los usuarios utilizan la misma contraseña para facilitar las pruebas iniciales.

**Contraseña Maestra:** `Arborea2026!`

| Rol | Email | Descripción |
| :--- | :--- | :--- |
| **Super Admin** | `super@arborea.cl` | Acceso al Hub SaaS global (MRR, gestión de todos los condominios). |
| **Admin Local** | `admin@arborea.cl` | Administrador de las copropiedades "Bosque de Casas" y "Torre de Alerces". |
| **Residente (Prop 1)** | `prop1@gmail.com` | Propietario en Bosque de Casas. |
| **Residente (Prop 6)** | `prop6@gmail.com` | Propietario en Torre de Alerces. |
| **Arrendatario 1** | `arren1@gmail.com` | Arrendatario en Casa 1 (Bosque de Casas). |

---

### Detalles del Ecosistema Seeded:

1.  **Condominio: Habitacional Las Rosas**
    *   20 Casas (Copropiedad de Casas).
    *   Ubicación: Peñalolén.
    *   Amenidades: Club House, Cancha de Pádel.

2.  **Condominio: Edificio Los Alerces**
    *   50 Departamentos (Torre B).
    *   Ubicación: Avenida Providencia.
    *   Amenidades: Sala Gourmet, Piscina Panorámica.

---

### Cómo ejecutar el Seeding
Si conectas tu propia base de datos MongoDB, puedes limpiar y recargar estos datos ejecutando:
`npx tsx server/seed.ts`
