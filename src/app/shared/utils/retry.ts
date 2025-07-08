import { Observable, throwError, timer } from 'rxjs';
import { mergeMap, retryWhen } from 'rxjs/operators';

export function retryWithBackoff<T>(maxAttempts = 3, baseDelayMs = 300) {
  return (source: Observable<T>): Observable<T> =>
    source.pipe(
      retryWhen((errors) =>
        errors.pipe(
          mergeMap((err, attempt) => {
            if (attempt >= maxAttempts - 1) return throwError(() => err);
            return timer(baseDelayMs * Math.pow(2, attempt));
          })
        )
      )
    );
}
