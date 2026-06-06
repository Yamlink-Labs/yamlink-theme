// Package vault implements the Yamlink note graph index.
package vault

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"time"
)

// ErrNotFound is returned when a note ID is not in the index.
var ErrNotFound = errors.New("note not found")

// NoteType represents the semantic type of a note.
type NoteType string

const (
	TypeContact NoteType = "contact"
	TypeProject NoteType = "project"
	TypeEntry   NoteType = "entry"
)

// Note is a single Yamlink document in the vault.
type Note struct {
	ID       string
	Title    string
	Type     NoteType
	Tags     []string
	Created  time.Time
	Modified time.Time
	Links    []string // outbound wikilinks
}

// Index holds all notes and their relationships.
type Index struct {
	mu    sync.RWMutex
	notes map[string]*Note
}

// NewIndex creates an empty note index.
func NewIndex() *Index {
	return &Index{notes: make(map[string]*Note)}
}

// Upsert inserts or replaces a note in the index.
func (idx *Index) Upsert(n *Note) {
	idx.mu.Lock()
	defer idx.mu.Unlock()
	idx.notes[n.ID] = n
}

// Get retrieves a note by ID, returning ErrNotFound if absent.
func (idx *Index) Get(id string) (*Note, error) {
	idx.mu.RLock()
	defer idx.mu.RUnlock()
	n, ok := idx.notes[id]
	if !ok {
		return nil, fmt.Errorf("%w: %s", ErrNotFound, id)
	}
	return n, nil
}

// Backlinks returns all notes that link to the given ID.
func (idx *Index) Backlinks(id string) []*Note {
	idx.mu.RLock()
	defer idx.mu.RUnlock()
	var result []*Note
	for _, n := range idx.notes {
		for _, link := range n.Links {
			if link == id {
				result = append(result, n)
				break
			}
		}
	}
	return result
}

// WatchChanges is a placeholder for an incremental update channel.
func (idx *Index) WatchChanges(ctx context.Context, ch chan<- *Note) {
	go func() {
		ticker := time.NewTicker(5 * time.Second)
		defer ticker.Stop()
		for {
			select {
			case <-ctx.Done():
				return
			case <-ticker.C:
				// In production this would diff the filesystem snapshot.
			}
		}
	}()
}
