#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack110320251736 } from '../lib/cdk-stack';

const app = new cdk.App();
new ProductApiStack110320251736(app, 'ProductApiStack110320251736', {});
