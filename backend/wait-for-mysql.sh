#!/bin/sh

echo "⏳ Waiting for MySQL to be ready..."

until nc -z mysql_db 3306; do
  echo "⏳ Still waiting for MySQL..."
  sleep 1
done

echo "✅ MySQL is up! Starting API..."
exec "$@"
