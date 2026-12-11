package bison;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.YearMonth;

import static org.junit.jupiter.api.Assertions.*;

class BisonTest2 {

    private Bison b;
    @BeforeEach
    void setUp() {
        b = new Bison ("Bill le beau Bison", 700, YearMonth.of(2026,1));
    }

    @Test
    void pesee() {
    }

    @Test
    void ageEnMois() {
    }

    @Test
    void estUnBebe() {
    }
}