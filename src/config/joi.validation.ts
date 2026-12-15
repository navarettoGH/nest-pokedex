import { createRequire } from 'module';
import * as JoiType from 'joi';

const require = createRequire(import.meta.url);
const Joi = require('joi') as typeof JoiType;

export const JoiValidationSchema = Joi.object({
    MONGODB: Joi.string().required(),
    PORT: Joi.number().default(3005),
    DEFAULT_LIMIT: Joi.number().default(6),
})
