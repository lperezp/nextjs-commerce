import { getCrashlytics } from 'firebase/crashlytics';
import { app } from './lib/firebase/config';

getCrashlytics(app);
