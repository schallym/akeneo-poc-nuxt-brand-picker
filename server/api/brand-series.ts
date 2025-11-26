import { AkeneoClient} from '@schally/node-akeneo-api-client';

export default defineEventHandler(async () => {
  try {
    const runtimeConfig = useRuntimeConfig();
    const akeneoClient = new AkeneoClient({
      baseUrl: runtimeConfig.akeneo.baseURL,
      clientId: runtimeConfig.akeneo.clientId,
      secret: runtimeConfig.akeneo.clientSecret,
      username: runtimeConfig.akeneo.username,
      password: runtimeConfig.akeneo.password,
    });

    const response = await akeneoClient.referenceEntities.attributes.listAttributeOptions('RE_Brand', 'series');

    return response.map(option => ({
      code: option.code,
      label: option.labels ? option.labels['en_GB'] || `[${option.code}]` : `[${option.code}]`
    }))
  } catch (error) {
    console.error(error);
    // Handle other errors
    throw createError({
      statusCode: 500,
      message: `An unexpected error occurred. ${(error as Error).message}`,
    });
  }
});
