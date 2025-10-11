#!/usr/bin/env node

/**
 * Validador de projects.json
 * Verifica que el archivo JSON tenga la estructura correcta
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function validateProjects(filePath) {
  log('\n🔍 Validando projects.json...', 'blue');
  
  // Verificar si el archivo existe
  if (!fs.existsSync(filePath)) {
    log(`❌ Error: El archivo ${filePath} no existe`, 'red');
    return false;
  }

  let data;
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    data = JSON.parse(content);
  } catch (error) {
    log(`❌ Error al parsear JSON: ${error.message}`, 'red');
    return false;
  }

  let isValid = true;
  let warnings = 0;

  // Validar estructura principal
  if (!data.projects || !Array.isArray(data.projects)) {
    log('❌ Error: No se encontró el array "projects"', 'red');
    isValid = false;
  } else {
    log(`✅ Array "projects" encontrado con ${data.projects.length} proyecto(s)`, 'green');
  }

  if (!data.bookCover) {
    log('⚠️  Advertencia: No se encontró "bookCover"', 'yellow');
    warnings++;
  }

  if (!data.backCover) {
    log('⚠️  Advertencia: No se encontró "backCover"', 'yellow');
    warnings++;
  }

  // Validar cada proyecto
  if (data.projects && Array.isArray(data.projects)) {
    data.projects.forEach((project, index) => {
      log(`\n📦 Validando proyecto ${index + 1}/${data.projects.length}...`, 'blue');

      // ID
      if (!project.id) {
        log(`  ❌ Error: Falta "id" en proyecto ${index}`, 'red');
        isValid = false;
      } else {
        log(`  ✅ ID: ${project.id}`, 'green');
      }

      // Title
      if (!project.title || !project.title.es || !project.title.en) {
        log('  ❌ Error: Falta "title" bilingüe', 'red');
        isValid = false;
      } else {
        log(`  ✅ Título: ${project.title.es}`, 'green');
      }

      // Category
      if (!project.category || !project.category.es || !project.category.en) {
        log('  ❌ Error: Falta "category" bilingüe', 'red');
        isValid = false;
      }

      // Description
      if (!project.description || !project.description.es || !project.description.en) {
        log('  ❌ Error: Falta "description" bilingüe', 'red');
        isValid = false;
      } else {
        // Advertir si la descripción es muy larga
        if (project.description.es.length > 200) {
          log('  ⚠️  Advertencia: Descripción muy larga (>200 caracteres)', 'yellow');
          warnings++;
        }
      }

      // Image
      if (!project.image) {
        log('  ❌ Error: Falta "image"', 'red');
        isValid = false;
      } else {
        // Verificar si la imagen existe
        const imagePath = path.join(__dirname, '..', '..', project.image);
        if (!fs.existsSync(imagePath)) {
          log(`  ⚠️  Advertencia: La imagen no existe: ${project.image}`, 'yellow');
          warnings++;
        }
      }

      // Technologies
      if (!project.technologies || !Array.isArray(project.technologies)) {
        log('  ❌ Error: Falta array "technologies"', 'red');
        isValid = false;
      } else {
        if (project.technologies.length === 0) {
          log('  ⚠️  Advertencia: No hay tecnologías listadas', 'yellow');
          warnings++;
        } else if (project.technologies.length > 6) {
          log('  ⚠️  Advertencia: Demasiadas tecnologías (>6)', 'yellow');
          warnings++;
        }
        log(`  ✅ Tecnologías: ${project.technologies.join(', ')}`, 'green');
      }

      // Links
      if (!project.links || !project.links.demo || !project.links.code) {
        log('  ❌ Error: Faltan "links" (demo y code)', 'red');
        isValid = false;
      }
    });
  }

  // Resumen final
  log('\n' + '='.repeat(50), 'blue');
  if (isValid) {
    log('✅ Validación completada exitosamente!', 'green');
    if (warnings > 0) {
      log(`⚠️  Se encontraron ${warnings} advertencia(s)`, 'yellow');
    }
  } else {
    log('❌ Validación fallida. Corrige los errores anteriores.', 'red');
  }
  log('='.repeat(50) + '\n', 'blue');

  return isValid;
}

// Script principal
const args = process.argv.slice(2);
const filePath = args[0] || path.join(__dirname, 'projects.json');

const isValid = validateProjects(filePath);
process.exit(isValid ? 0 : 1);
