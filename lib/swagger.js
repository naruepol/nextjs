import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Product Management API',
    version: '1.0.0',
    description: 'A complete CRUD API for managing products with search and pagination features',
    contact: {
      name: 'API Support',
      email: 'support@example.com',
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
    {
      url: 'https://your-domain.com',
      description: 'Production server',
    },
  ],
  components: {
    schemas: {
      Product: {
        type: 'object',
        required: ['name', 'description', 'price', 'category'],
        properties: {
          id: {
            type: 'integer',
            description: 'Unique identifier for the product',
            example: 1,
          },
          name: {
            type: 'string',
            description: 'Name of the product',
            example: 'iPhone 15 Pro',
          },
          description: {
            type: 'string',
            description: 'Detailed description of the product',
            example: 'Latest iPhone with A17 Pro chip and titanium design',
          },
          price: {
            type: 'number',
            format: 'float',
            minimum: 0.01,
            description: 'Price of the product in USD',
            example: 999.99,
          },
          category: {
            type: 'string',
            description: 'Category of the product',
            example: 'Electronics',
          },
          stock: {
            type: 'integer',
            minimum: 0,
            description: 'Available stock quantity',
            example: 50,
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Timestamp when the product was created',
            example: '2024-01-15T10:30:00Z',
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Timestamp when the product was last updated',
            example: '2024-01-15T10:30:00Z',
          },
        },
      },
      ProductInput: {
        type: 'object',
        required: ['name', 'description', 'price', 'category'],
        properties: {
          name: {
            type: 'string',
            description: 'Name of the product',
            example: 'iPhone 15 Pro',
          },
          description: {
            type: 'string',
            description: 'Detailed description of the product',
            example: 'Latest iPhone with A17 Pro chip and titanium design',
          },
          price: {
            type: 'number',
            format: 'float',
            minimum: 0.01,
            description: 'Price of the product in USD',
            example: 999.99,
          },
          category: {
            type: 'string',
            description: 'Category of the product',
            example: 'Electronics',
          },
          stock: {
            type: 'integer',
            minimum: 0,
            description: 'Available stock quantity',
            example: 50,
            default: 0,
          },
        },
      },
      ProductUpdate: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the product',
            example: 'iPhone 15 Pro',
          },
          description: {
            type: 'string',
            description: 'Detailed description of the product',
            example: 'Latest iPhone with A17 Pro chip and titanium design',
          },
          price: {
            type: 'number',
            format: 'float',
            minimum: 0.01,
            description: 'Price of the product in USD',
            example: 999.99,
          },
          category: {
            type: 'string',
            description: 'Category of the product',
            example: 'Electronics',
          },
          stock: {
            type: 'integer',
            minimum: 0,
            description: 'Available stock quantity',
            example: 50,
          },
        },
      },
      SuccessResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          data: {
            oneOf: [
              { $ref: '#/components/schemas/Product' },
              { type: 'array', items: { $ref: '#/components/schemas/Product' } },
            ],
          },
          message: {
            type: 'string',
            example: 'Operation completed successfully',
          },
          pagination: {
            type: 'object',
            properties: {
              current: {
                type: 'integer',
                example: 1,
              },
              pages: {
                type: 'integer',
                example: 5,
              },
              count: {
                type: 'integer',
                example: 50,
              },
            },
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: false,
          },
          message: {
            type: 'string',
            example: 'Error message description',
          },
          error: {
            type: 'string',
            example: 'Detailed error information',
          },
        },
      },
    },
  },
  paths: {
    '/api/products': {
      get: {
        tags: ['Products'],
        summary: 'Get all products',
        description: 'Retrieve all products with optional search and pagination',
        parameters: [
          {
            name: 'page',
            in: 'query',
            description: 'Page number for pagination',
            required: false,
            schema: {
              type: 'integer',
              minimum: 1,
              default: 1,
            },
          },
          {
            name: 'limit',
            in: 'query',
            description: 'Number of items per page',
            required: false,
            schema: {
              type: 'integer',
              minimum: 1,
              maximum: 100,
              default: 10,
            },
          },
          {
            name: 'search',
            in: 'query',
            description: 'Search term to filter products by name, description, or category',
            required: false,
            schema: {
              type: 'string',
            },
          },
        ],
        responses: {
          '200': {
            description: 'Successfully retrieved products',
            content: {
              'application/json': {
                schema: {
                  allOf: [
                    { $ref: '#/components/schemas/SuccessResponse' },
                    {
                      type: 'object',
                      properties: {
                        data: {
                          type: 'array',
                          items: { $ref: '#/components/schemas/Product' },
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      post: {
        tags: ['Products'],
        summary: 'Create a new product',
        description: 'Create a new product with the provided information',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ProductInput' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Product created successfully',
            content: {
              'application/json': {
                schema: {
                  allOf: [
                    { $ref: '#/components/schemas/SuccessResponse' },
                    {
                      type: 'object',
                      properties: {
                        data: { $ref: '#/components/schemas/Product' },
                      },
                    },
                  ],
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
    '/api/products/{id}': {
      get: {
        tags: ['Products'],
        summary: 'Get a product by ID',
        description: 'Retrieve a specific product by its ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'Product ID',
            required: true,
            schema: {
              type: 'integer',
            },
          },
        ],
        responses: {
          '200': {
            description: 'Successfully retrieved product',
            content: {
              'application/json': {
                schema: {
                  allOf: [
                    { $ref: '#/components/schemas/SuccessResponse' },
                    {
                      type: 'object',
                      properties: {
                        data: { $ref: '#/components/schemas/Product' },
                      },
                    },
                  ],
                },
              },
            },
          },
          '404': {
            description: 'Product not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      put: {
        tags: ['Products'],
        summary: 'Update a product',
        description: 'Update an existing product (partial updates supported)',
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'Product ID',
            required: true,
            schema: {
              type: 'integer',
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ProductUpdate' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Product updated successfully',
            content: {
              'application/json': {
                schema: {
                  allOf: [
                    { $ref: '#/components/schemas/SuccessResponse' },
                    {
                      type: 'object',
                      properties: {
                        data: { $ref: '#/components/schemas/Product' },
                      },
                    },
                  ],
                },
              },
            },
          },
          '400': {
            description: 'Bad request - validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '404': {
            description: 'Product not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      delete: {
        tags: ['Products'],
        summary: 'Delete a product',
        description: 'Delete a specific product by its ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            description: 'Product ID',
            required: true,
            schema: {
              type: 'integer',
            },
          },
        ],
        responses: {
          '200': {
            description: 'Product deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                      example: true,
                    },
                    message: {
                      type: 'string',
                      example: 'Product deleted successfully',
                    },
                  },
                },
              },
            },
          },
          '404': {
            description: 'Product not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
  },
};

const options = {
  definition: swaggerDefinition,
  apis: ['./pages/api/**/*.js'], // paths to files containing OpenAPI definitions
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
