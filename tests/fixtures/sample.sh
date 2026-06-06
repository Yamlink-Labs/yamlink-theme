#!/usr/bin/env bash
# Yamlink vault sync helper — backup and export notes

VAULT_DIR="${HOME}/vault"
BACKUP_DIR="${HOME}/.yamlink-backups"
LOG_FILE="${BACKUP_DIR}/sync.log"
MAX_BACKUPS=10

log() {
  echo "[$(date +%Y-%m-%dT%H:%M:%S)] $*" | tee -a "${LOG_FILE}"
}

backup_vault() {
  local ts
  ts=$(date +%Y%m%d_%H%M%S)
  local dest="${BACKUP_DIR}/vault_${ts}.tar.gz"

  if [[ ! -d "${VAULT_DIR}" ]]; then
    log "ERROR: vault directory not found at ${VAULT_DIR}"
    return 1
  fi

  mkdir -p "${BACKUP_DIR}"
  tar -czf "${dest}" -C "$(dirname "${VAULT_DIR}")" "$(basename "${VAULT_DIR}")" \
    && log "Backup created: ${dest}" \
    || { log "ERROR: backup failed"; return 1; }

  # Rotate old backups
  local count
  count=$(find "${BACKUP_DIR}" -name 'vault_*.tar.gz' | wc -l)
  if (( count > MAX_BACKUPS )); then
    find "${BACKUP_DIR}" -name 'vault_*.tar.gz' \
      | sort | head -n $(( count - MAX_BACKUPS )) | xargs rm -f
    log "Rotated backups, kept last ${MAX_BACKUPS}"
  fi
}

export_notes() {
  local format="${1:-json}"
  local out="${BACKUP_DIR}/export_${format}.out"

  case "${format}" in
    json)  yq eval -o=json . "${VAULT_DIR}"/**/*.md > "${out}" ;;
    csv)   echo "id,title,type,date" > "${out}" ;;
    *)     log "Unknown format: ${format}"; return 1 ;;
  esac
  log "Export complete: ${out}"
}

# Main
log "Starting vault sync"
backup_vault || exit $?
export_notes "${1:-json}"
log "Sync complete"
