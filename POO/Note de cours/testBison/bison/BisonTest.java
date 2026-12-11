package bison;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.YearMonth;

import static org.junit.jupiter.api.Assertions.*;

class BisonTest {

    private Bison b;

    @BeforeEach
    void setUp() {
        b = new Bison("Bill le beau bison", 700, YearMonth.of(2026, 1));

    }

    @Test
    void pesee() {
        b.pesee(725, YearMonth.of(2026, 11));
        assertEquals("2026-11 : 725.0 kg", b.getHistoriquePoids());
        assertEquals(725, b.getPoidsKg());
    }

    @Test
    void ageEnMois() {
    }

    @Test
    void estUnBebe() {
        assertTrue(b.estUnBebe());
    }

    @Test
    void testEstUnBebe() {
        assertFalse(b.estUnBebe(YearMonth.of(2028,11)));
    }

    @Test
    void poidsNonValide(){
        assertThrows(IllegalArgumentException.class, () -> b.pesee(-2, YearMonth.of(2027, 12)));
    }


}