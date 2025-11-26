import { AkeneoClient} from '@schally/node-akeneo-api-client';

export default defineEventHandler(async (event) => {
  try {
    const runtimeConfig = useRuntimeConfig();
    const akeneoClient = new AkeneoClient({
      baseUrl: runtimeConfig.akeneo.baseURL,
      clientId: runtimeConfig.akeneo.clientId,
      secret: runtimeConfig.akeneo.clientSecret,
      username: runtimeConfig.akeneo.username,
      password: runtimeConfig.akeneo.password,
    });

    const productUuid = getRouterParam(event, 'product-uuid');

    if (!productUuid) {
      throw createError({
        statusCode: 400,
        message: 'Product UUID is required',
      });
    }

    return await akeneoClient.productsUuid.get(productUuid);
  } catch (error) {
    console.error(error);
    // Handle other errors
    throw createError({
      statusCode: 500,
      message: `An unexpected error occurred. ${(error as Error).message}`,
    });
  }
});
