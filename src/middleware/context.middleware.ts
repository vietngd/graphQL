import { Context } from '@/graphql/common/base.type';
import { setContext } from '@/utils/contextStore';

export const createContext = async ({ req, res }: { req: any, res: any }): Promise<Context> => {
  const context: Context = {
    req,
    res,
    headers: req.headers
  };
  setContext(context);

  return context;
};
