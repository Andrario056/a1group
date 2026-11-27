import type { Schema, Struct } from '@strapi/strapi';

export interface CatalogSpec extends Struct.ComponentSchema {
  collectionName: 'components_catalog_specs';
  info: {
    description: 'Par etiqueta/valor de ficha t\u00E9cnica';
    displayName: 'Especificaci\u00F3n';
    icon: 'list';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceAudience extends Struct.ComponentSchema {
  collectionName: 'components_service_audiences';
  info: {
    description: 'Tipo de inmueble o cliente objetivo';
    displayName: 'Audiencia';
    icon: 'users';
  };
  attributes: {
    icon: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'building-skyscraper'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceFeature extends Struct.ComponentSchema {
  collectionName: 'components_service_features';
  info: {
    description: 'Item con icono, t\u00EDtulo y descripci\u00F3n (pilares, beneficios, servicios, razones)';
    displayName: 'Caracter\u00EDstica';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'droplet'>;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceProblem extends Struct.ComponentSchema {
  collectionName: 'components_service_problems';
  info: {
    description: 'Secci\u00F3n de contexto/problema con items';
    displayName: 'Problema';
    icon: 'alertTriangle';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String;
    items: Schema.Attribute.Component<'service.feature', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServiceStep extends Struct.ComponentSchema {
  collectionName: 'components_service_steps';
  info: {
    description: 'Paso numerado de un proceso';
    displayName: 'Paso';
    icon: 'arrowRight';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'droplet'>;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'catalog.spec': CatalogSpec;
      'service.audience': ServiceAudience;
      'service.feature': ServiceFeature;
      'service.problem': ServiceProblem;
      'service.step': ServiceStep;
    }
  }
}
