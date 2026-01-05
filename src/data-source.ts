import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
const dbConfig = require('../ormconfig') as DataSourceOptions;

export const AppDataSource = new DataSource(dbConfig);
