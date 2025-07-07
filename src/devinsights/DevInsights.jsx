import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BlogHome from './pages/BlogHome';
import ArticleDetail from './pages/ArticleDetail';
import AdminPanel from './pages/AdminPanel';

// Datos iniciales de artículos
const initialArticles = [
  {
    id: 1,
    slug: 'react-hooks-guia-completa',
    title: 'React Hooks: Una Guía Completa para Principiantes',
    author: 'María García',
    category: 'React',
    date: '2024-01-15',
    summary: 'Descubre cómo usar los hooks más importantes de React para crear componentes funcionales más eficientes y mantenibles.',
    content: `
# React Hooks: Una Guía Completa para Principiantes

Los hooks de React han revolucionado la forma en que escribimos componentes funcionales. En este artículo, exploraremos los hooks más importantes y cómo utilizarlos efectivamente.

## ¿Qué son los Hooks?

Los hooks son funciones especiales que te permiten "engancharte" a características de React desde componentes funcionales. Fueron introducidos en React 16.8 y han cambiado completamente el paradigma de desarrollo.

## useState - El Hook Básico

El hook useState es probablemente el más utilizado. Te permite agregar estado a componentes funcionales:

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrementar
      </button>
    </div>
  );
}
\`\`\`

## useEffect - Efectos Secundarios

useEffect te permite realizar efectos secundarios en componentes funcionales:

\`\`\`jsx
import { useEffect, useState } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);
  
  return user ? <div>{user.name}</div> : <div>Cargando...</div>;
}
\`\`\`

## useContext - Compartir Estado

useContext te permite consumir el contexto de React:

\`\`\`jsx
import { createContext, useContext } from 'react';

const ThemeContext = createContext();

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Botón</button>;
}
\`\`\`

## Conclusión

Los hooks han simplificado enormemente el desarrollo con React, haciendo que el código sea más legible y mantenible. Es fundamental dominar estos conceptos para ser un desarrollador React efectivo.

### Próximos Pasos

- Practica con proyectos pequeños
- Experimenta con hooks personalizados
- Lee la documentación oficial de React
    `,
    readTime: '8 min'
  },
  {
    id: 2,
    slug: 'tailwind-css-tips-produccion',
    title: 'Tailwind CSS: Tips y Trucos para Producción',
    author: 'Carlos Rodríguez',
    category: 'UI/UX',
    date: '2024-01-10',
    summary: 'Optimiza tu workflow con Tailwind CSS usando estos consejos probados en producción para mejorar la eficiencia y mantenibilidad.',
    content: `
# Tailwind CSS: Tips y Trucos para Producción

Tailwind CSS se ha convertido en una de las herramientas más populares para el desarrollo frontend. En este artículo, compartiré consejos prácticos que he aprendido trabajando en proyectos de producción.

## 1. Configuración Optimizada

Una configuración bien pensada puede ahorrarte mucho tiempo:

\`\`\`javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    }
  },
  plugins: [],
}
\`\`\`

## 2. Componentes Reutilizables

Crea componentes base que puedas reutilizar:

\`\`\`jsx
function Button({ children, variant = 'primary', ...props }) {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-colors';
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900',
    outline: 'border border-primary-500 text-primary-500 hover:bg-primary-50'
  };
  
  return (
    <button className={\`\${baseClasses} \${variants[variant]}\`} {...props}>
      {children}
    </button>
  );
}
\`\`\`

## 3. Responsive Design Eficiente

Utiliza las clases responsive de manera inteligente:

\`\`\`jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div className="p-4 bg-white rounded-lg shadow-md">
    <h3 className="text-lg font-semibold mb-2">Card Title</h3>
    <p className="text-gray-600">Card content goes here...</p>
  </div>
</div>
\`\`\`

## 4. Dark Mode

Implementa modo oscuro fácilmente:

\`\`\`jsx
function Card({ children }) {
  return (
    <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg p-6 shadow-md">
      {children}
    </div>
  );
}
\`\`\`

## 5. Optimización de Bundle

Para producción, asegúrate de purgar las clases no utilizadas:

\`\`\`javascript
// postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    ...(process.env.NODE_ENV === 'production' ? { cssnano: {} } : {})
  }
}
\`\`\`

## Conclusión

Tailwind CSS puede ser una herramienta muy poderosa cuando se usa correctamente. Estos tips te ayudarán a crear código más mantenible y eficiente.

### Recursos Adicionales

- [Documentación oficial de Tailwind](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/)
- [Tailwind CSS Cheat Sheet](https://nerdcave.com/tailwind-cheat-sheet)
    `,
    readTime: '6 min'
  },
  {
    id: 3,
    slug: 'nodejs-api-rest-mejores-practicas',
    title: 'Node.js API REST: Mejores Prácticas para 2024',
    author: 'Ana Martínez',
    category: 'Backend',
    date: '2024-01-05',
    summary: 'Aprende las mejores prácticas para construir APIs REST robustas y escalables con Node.js, incluyendo seguridad, validación y documentación.',
    content: `
# Node.js API REST: Mejores Prácticas para 2024

Construir una API REST robusta y escalable requiere seguir ciertas mejores prácticas. En este artículo, exploraremos las técnicas más importantes para crear APIs de calidad.

## 1. Estructura del Proyecto

Una buena estructura es fundamental para la mantenibilidad:

\`\`\`
src/
├── controllers/
│   ├── userController.js
│   └── productController.js
├── models/
│   ├── User.js
│   └── Product.js
├── routes/
│   ├── userRoutes.js
│   └── productRoutes.js
├── middleware/
│   ├── auth.js
│   ├── validation.js
│   └── errorHandler.js
├── utils/
│   ├── database.js
│   └── logger.js
└── app.js
\`\`\`

## 2. Validación de Datos

Siempre valida los datos de entrada:

\`\`\`javascript
const Joi = require('joi');

const userSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required()
});

const validateUser = (req, res, next) => {
  const { error } = userSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      error: error.details[0].message
    });
  }
  next();
};
\`\`\`

## 3. Manejo de Errores

Implementa un manejo de errores centralizado:

\`\`\`javascript
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Datos de entrada inválidos',
      details: err.message
    });
  }
  
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      error: 'No autorizado'
    });
  }
  
  res.status(500).json({
    error: 'Error interno del servidor'
  });
};
\`\`\`

## 4. Autenticación y Autorización

Implementa JWT para autenticación:

\`\`\`javascript
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
};

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};
\`\`\`

## 5. Rate Limiting

Protege tu API contra abuso:

\`\`\`javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por ventana
  message: {
    error: 'Demasiadas requests desde esta IP'
  }
});

app.use('/api/', limiter);
\`\`\`

## 6. Documentación con Swagger

Documenta tu API automáticamente:

\`\`\`javascript
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Mi API REST',
      version: '1.0.0',
      description: 'Documentación de mi API'
    }
  },
  apis: ['./routes/*.js']
};

const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
\`\`\`

## Conclusión

Seguir estas mejores prácticas te ayudará a crear APIs más robustas, seguras y mantenibles. Recuerda que la calidad del código es tan importante como la funcionalidad.

### Próximos Pasos

- Implementa testing automatizado
- Configura CI/CD
- Monitorea el rendimiento
- Documenta todo el código
    `,
    readTime: '12 min'
  },
  {
    id: 4,
    slug: 'freelance-desarrollo-web-guia',
    title: 'Freelance en Desarrollo Web: Guía Completa para Empezar',
    author: 'Luis Fernández',
    category: 'Freelance',
    date: '2024-01-01',
    summary: 'Todo lo que necesitas saber para comenzar tu carrera como desarrollador web freelance, desde encontrar clientes hasta gestionar proyectos.',
    content: `
# Freelance en Desarrollo Web: Guía Completa para Empezar

El desarrollo web freelance puede ser una carrera muy gratificante, pero requiere preparación y estrategia. En esta guía completa, te mostraré todo lo que necesitas saber para comenzar.

## 1. Preparación Inicial

Antes de lanzarte al freelance, asegúrate de tener:

### Habilidades Técnicas Sólidas
- HTML, CSS, JavaScript
- Al menos un framework (React, Vue, Angular)
- Conocimientos de backend (Node.js, PHP, Python)
- Git y control de versiones
- Diseño responsive

### Portfolio Profesional
Crea un portfolio que muestre:
- Proyectos reales y funcionales
- Código limpio y bien documentado
- Diseños atractivos y modernos
- Casos de estudio detallados

## 2. Encontrar Clientes

### Plataformas de Freelance
- **Upwork**: Gran volumen de proyectos
- **Fiverr**: Ideal para servicios específicos
- **Freelancer.com**: Variedad de proyectos
- **Toptal**: Para desarrolladores senior

### Networking
- LinkedIn: Conecta con otros profesionales
- Meetups locales: Eventos de tecnología
- Redes sociales: Twitter, Instagram
- Blog personal: Demuestra expertise

## 3. Propuesta de Valor

Define claramente qué ofreces:

\`\`\`
✅ Desarrollo web completo
✅ Diseño responsive
✅ Optimización SEO
✅ Mantenimiento post-lanzamiento
✅ Soporte técnico
✅ Capacitación del cliente
\`\`\`

## 4. Precios y Facturación

### Estrategias de Precios
- **Por hora**: $25-100 USD dependiendo de experiencia
- **Por proyecto**: Estimación basada en complejidad
- **Por valor**: Basado en el ROI del cliente

### Facturación Profesional
- Usa herramientas como FreshBooks o QuickBooks
- Establece términos claros de pago
- Requiere depósito inicial (30-50%)
- Factura en hitos del proyecto

## 5. Gestión de Proyectos

### Herramientas Recomendadas
- **Trello/Asana**: Gestión de tareas
- **Slack/Discord**: Comunicación con clientes
- **GitHub/GitLab**: Control de versiones
- **Figma**: Diseño y prototipado
- **Notion**: Documentación

### Proceso de Trabajo
1. **Discovery**: Entender necesidades del cliente
2. **Proposal**: Propuesta detallada con timeline
3. **Design**: Wireframes y mockups
4. **Development**: Desarrollo iterativo
5. **Testing**: Pruebas exhaustivas
6. **Launch**: Despliegue y capacitación

## 6. Comunicación con Clientes

### Mejores Prácticas
- Responde emails en 24 horas
- Usa lenguaje claro, sin jerga técnica
- Proporciona actualizaciones regulares
- Documenta todas las decisiones
- Establece expectativas claras

### Manejo de Conflictos
- Mantén comunicación profesional
- Documenta todo por escrito
- Ten contratos claros
- Establece procesos de revisión

## 7. Crecimiento y Escalabilidad

### Automatización
- Templates de propuestas
- Scripts de desarrollo
- Herramientas de testing automatizado
- Sistemas de facturación automática

### Especialización
Considera especializarte en:
- E-commerce
- Aplicaciones web progresivas (PWA)
- APIs y microservicios
- Optimización de rendimiento

## 8. Aspectos Legales y Financieros

### Contratos
- Acuerdo de trabajo independiente
- Términos de servicio claros
- Política de propiedad intelectual
- Cláusulas de confidencialidad

### Finanzas
- Separa cuentas personales y de negocio
- Mantén registros detallados
- Ahorra para impuestos
- Considera un contador profesional

## Conclusión

El freelance en desarrollo web puede ser muy gratificante, pero requiere dedicación y profesionalismo. Comienza pequeño, construye tu reputación y crece gradualmente.

### Recursos Adicionales

- [Freelancers Union](https://www.freelancersunion.org/)
- [The Freelancer's Bible](https://www.amazon.com/Freelancers-Bible-Everything-Successful-Independent/dp/081299318X)
- [Double Your Freelancing](https://doubleyourfreelancing.com/)

### Próximos Pasos

1. Crea tu portfolio profesional
2. Establece presencia en redes sociales
3. Comienza con proyectos pequeños
4. Construye relaciones con otros freelancers
5. Invierte en tu educación continua
    `,
    readTime: '15 min'
  }
];

export default function DevInsights() {
  const [articles, setArticles] = useState(() => {
    const savedArticles = localStorage.getItem('devinsights-articles');
    return savedArticles ? JSON.parse(savedArticles) : initialArticles;
  });

  // Guardar artículos en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('devinsights-articles', JSON.stringify(articles));
  }, [articles]);

  const addArticle = (newArticle) => {
    const article = {
      ...newArticle,
      id: Date.now(),
      slug: newArticle.title.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, ''),
      date: new Date().toISOString().split('T')[0],
      readTime: `${Math.ceil(newArticle.content.split(' ').length / 200)} min`
    };
    setArticles(prev => [article, ...prev]);
  };

  const deleteArticle = (id) => {
    setArticles(prev => prev.filter(article => article.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<BlogHome articles={articles} />} />
          <Route path="/post/:slug" element={<ArticleDetail articles={articles} />} />
          <Route path="/admin" element={<AdminPanel articles={articles} onAddArticle={addArticle} onDeleteArticle={deleteArticle} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
} 