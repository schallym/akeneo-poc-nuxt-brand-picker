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

    const brandResponse = await akeneoClient.referenceEntities.records.list('RE_Brand');

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    return brandResponse._embedded.items;
  } catch (error) {
    console.error(error);
    // Handle other errors
    throw createError({
      statusCode: 500,
      message: `An unexpected error occurred. ${(error as Error).message}`,
    });
  }
});
