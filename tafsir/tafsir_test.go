package tafsir

import (
	"fmt"
	"strings"
	"testing"
)

func TestSharedPassagesAndInvalidPointers(t *testing.T) {
	edition := Edition{ID: "test", Title: "Test tafsir"}
	c, err := Parse([]byte(`{"1:1":{"text":"One passage","ayah_keys":["1:1","1:2"]},"1:2":"1:1"}`), edition)
	if err != nil {
		t.Fatal(err)
	}
	if c.Get(1, 1) != c.Get(1, 2) || len(c.Passages()) != 1 || len(c.Get(1, 1).Ayahs) != 2 {
		t.Fatal("lost shared passage")
	}
	for _, data := range []string{`{"1:1":"1:2"}`, `{"1:1":"1:2","1:2":"1:1"}`, `{"1:1":{"text":""}}`, `{"1:1":{"text":"x","ayah_keys":["1:2"]},"1:2":{"text":"y"}}`} {
		if _, err := Parse([]byte(data), edition); err == nil {
			t.Fatalf("accepted %s", data)
		}
	}
}
func TestBundledCorpus(t *testing.T) {
	c := Load()
	if c != Load() {
		t.Fatal("corpus loaded repeatedly")
	}
	total := 0
	for _, p := range c.Passages() {
		total += len(p.Ayahs)
	}
	if total != 6236 {
		t.Fatalf("coverage %d", total)
	}
}

func TestReadingEditions(t *testing.T) {
	editions := Editions()
	if len(editions) != 3 || editions[0] != Load() {
		t.Fatal("reading editions changed default")
	}
	for _, c := range editions {
		total := 0
		for _, p := range c.Passages() {
			total += len(p.Ayahs)
			for _, ref := range p.Ayahs {
				ch, v := Numbers(ref)
				if c.Get(ch, v) != p {
					t.Fatalf("lost shared passage %s", ref)
				}
			}
		}
		if total != 6236 {
			t.Fatalf("%s coverage %d", c.Edition.ID, total)
		}
	}
	if editions[1].Edition.SourceURL != "https://qul.tarteel.ai/resources/tafsir/266" {
		t.Fatal("missing Al-Mukhtasar attribution")
	}
}

func TestIbnKathirVerseSpacing(t *testing.T) {
	for _, collection := range Editions() {
		if collection.Edition.ID != "ibn-kathir-en" {
			continue
		}
		passage := collection.Get(53, 48)
		if passage == nil {
			t.Fatal("missing Ibn Kathir passage for 53:48")
		}
		lines := strings.Split(passage.Text, "\n\n")
		if len(lines) < 14 {
			t.Fatalf("expected a separate line for each verse, got %d lines", len(lines))
		}
		for i := range 14 {
			if !strings.HasSuffix(lines[i], fmt.Sprintf(" (%d)", i+42)) {
				t.Errorf("verse %d is not on its own line: %q", i+42, lines[i])
			}
		}
		commentary := collection.Get(2, 61)
		if commentary == nil {
			t.Fatal("missing Ibn Kathir passage for 2:61")
		}
		const numberedList = "(1)a man who was killed by a Prophet or who killed a Prophet, (2)an unjust ruler and (3)one who mutilates"
		if !strings.Contains(commentary.Text, numberedList) {
			t.Error("numbered commentary list at 2:61 was reformatted")
		}
		return
	}
	t.Fatal("missing Ibn Kathir edition")
}
